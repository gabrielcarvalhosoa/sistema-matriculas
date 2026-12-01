-- =============================================================================
-- Sistema de Matrículas — esquema do banco (Supabase / PostgreSQL)
-- -----------------------------------------------------------------------------
-- Como usar: Supabase → SQL Editor → New query → colar este arquivo → Run.
--
-- ATENÇÃO: o bloco 0 apaga as tabelas do sistema antes de recriá-las.
-- Rodar de novo zera os dados (as contas de login em Authentication continuam,
-- e os perfis delas são recriados como "pendente" no bloco 9).
--
-- Modelos UML correspondentes: docs/modelos/v2/05-modelo-de-dados.md
-- Regras (RN01–RN10): docs/decisoes.md
-- =============================================================================


-- =============================================================================
-- 0. LIMPEZA (permite rodar o arquivo mais de uma vez)
-- =============================================================================
drop trigger if exists ao_criar_usuario on auth.users;
drop table if exists public.notificacoes_cobranca cascade;
drop table if exists public.matriculas cascade;
drop table if exists public.ofertas cascade;
drop table if exists public.semestres cascade;
drop table if exists public.disciplinas cascade;
drop table if exists public.perfis cascade;
drop table if exists public.cursos cascade;
drop function if exists public.criar_perfil_do_novo_usuario() cascade;
drop function if exists public.meu_papel() cascade;
drop function if exists public.eh_secretaria() cascade;
drop function if exists public.hoje_sp() cascade;
drop function if exists public.modo_sistema() cascade;
drop function if exists public.professor_tem_aluno(uuid) cascade;
drop function if exists public.validar_perfil() cascade;
drop function if exists public.validar_semestre() cascade;
drop function if exists public.impedir_exclusao_semestre() cascade;
drop function if exists public.validar_oferta() cascade;
drop function if exists public.validar_matricula() cascade;
drop function if exists public.atualizar_status_oferta() cascade;
drop function if exists public.encerrar_periodo(bigint) cascade;
drop function if exists public.confirmar_inscricao(bigint) cascade;
drop function if exists public.inscritos_por_oferta(bigint) cascade;


-- =============================================================================
-- 1. TABELAS (classes do diagrama)
-- =============================================================================

-- Curso: nome e número de créditos.
create table public.cursos (
    id        bigint generated always as identity primary key,
    nome      text not null unique,
    creditos  integer not null check (creditos > 0)
);

-- Usuario (Aluno, Professor, Secretaria): herança representada pela coluna "papel".
-- O id é o mesmo do usuário do Supabase Auth.
create table public.perfis (
    id         uuid primary key references auth.users (id) on delete cascade,
    nome       text not null,
    email      text not null,
    papel      text check (papel in ('aluno', 'professor', 'secretaria')),
    status     text not null default 'pendente'
               check (status in ('pendente', 'aprovado', 'recusado')),
    ra         text unique,
    curso_id   bigint references public.cursos (id),
    criado_em  timestamptz not null default now(),
    -- Aluno aprovado precisa de curso e RA (HU03).
    constraint aluno_aprovado_tem_curso_e_ra check (
        papel is distinct from 'aluno' or status <> 'aprovado'
        or (curso_id is not null and ra is not null)
    ),
    -- Aprovado sempre tem papel.
    constraint aprovado_tem_papel check (status <> 'aprovado' or papel is not null)
);

-- Disciplina: pertence a um curso e é obrigatória ou optativa (I01).
create table public.disciplinas (
    id        bigint generated always as identity primary key,
    codigo    text not null unique,
    nome      text not null,
    tipo      text not null check (tipo in ('obrigatoria', 'optativa')),
    curso_id  bigint not null references public.cursos (id)
);

-- Semestre: período de matrículas e status (I03).
create table public.semestres (
    id                 bigint generated always as identity primary key,
    identificador      text not null unique,
    inicio_matriculas  date not null,
    fim_matriculas     date not null,
    status             text not null default 'planejamento'
                       check (status in ('planejamento', 'matriculas_abertas', 'encerrado')),
    constraint periodo_valido check (fim_matriculas >= inicio_matriculas)
);

-- Só um semestre com matrículas abertas por vez (I03).
create unique index um_semestre_aberto
    on public.semestres ((true)) where status = 'matriculas_abertas';

-- Oferta: disciplina + professor em um semestre. O conjunto forma o currículo (I02).
create table public.ofertas (
    id             bigint generated always as identity primary key,
    semestre_id    bigint not null references public.semestres (id) on delete cascade,
    disciplina_id  bigint not null references public.disciplinas (id),
    professor_id   uuid not null references public.perfis (id),
    status         text not null default 'aberta'
                   check (status in ('aberta', 'lotada', 'ativa', 'cancelada')),
    constraint uma_oferta_por_disciplina unique (semestre_id, disciplina_id)  -- RN10
);

-- Matrícula de um aluno em uma oferta.
create table public.matriculas (
    id         bigint generated always as identity primary key,
    aluno_id   uuid not null default auth.uid() references public.perfis (id),
    oferta_id  bigint not null references public.ofertas (id) on delete cascade,
    status     text not null default 'ativa'
               check (status in ('ativa', 'cancelada', 'efetivada', 'nao_efetivada')),
    criada_em  timestamptz not null default now()
);

-- RN06: no máximo uma matrícula ATIVA por aluno e oferta (pode refazer após cancelar).
create unique index uma_matricula_ativa_por_oferta
    on public.matriculas (aluno_id, oferta_id) where status = 'ativa';

create index matriculas_oferta_idx on public.matriculas (oferta_id);

-- Notificação ao sistema de cobranças (D03). Criada só pela função confirmar_inscricao.
create table public.notificacoes_cobranca (
    id           bigint generated always as identity primary key,
    aluno_id     uuid not null references public.perfis (id),
    semestre_id  bigint not null references public.semestres (id) on delete cascade,
    itens        jsonb not null,
    criada_em    timestamptz not null default now()
);


-- =============================================================================
-- 2. FUNÇÕES AUXILIARES
-- "security definer" roda com os privilégios do dono, para que as políticas RLS
-- possam consultar perfis sem entrar em recursão.
-- =============================================================================

-- Papel do usuário logado, apenas se ele estiver aprovado (RN08).
create function public.meu_papel()
returns text
language sql stable security definer set search_path = ''
as $$
    select papel from public.perfis
    where id = auth.uid() and status = 'aprovado';
$$;

create function public.eh_secretaria()
returns boolean
language sql stable security definer set search_path = ''
as $$
    select coalesce(public.meu_papel() = 'secretaria', false);
$$;

-- Data de hoje no fuso de Belo Horizonte (o servidor usa UTC).
create function public.hoje_sp()
returns date
language sql stable set search_path = ''
as $$
    select (now() at time zone 'America/Sao_Paulo')::date;
$$;

-- Indica que a alteração está sendo feita por uma função do próprio sistema
-- (encerramento do período ou recálculo de vagas), e não direto pelo usuário.
create function public.modo_sistema()
returns boolean
language sql stable set search_path = ''
as $$
    select coalesce(current_setting('app.modo_sistema', true), '') = 'on';
$$;

-- O professor logado leciona alguma oferta em que este aluno se matriculou? (RN09)
create function public.professor_tem_aluno(p_aluno uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
    select exists (
        select 1
        from public.matriculas m
        join public.ofertas o on o.id = m.oferta_id
        where m.aluno_id = p_aluno
          and o.professor_id = auth.uid()
          and m.status in ('ativa', 'efetivada')
    );
$$;


-- =============================================================================
-- 3. CADASTRO: cria o perfil "pendente" quando alguém se cadastra (HU01, D02)
-- =============================================================================
create function public.criar_perfil_do_novo_usuario()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
    insert into public.perfis (id, nome, email)
    values (
        new.id,
        coalesce(nullif(trim(new.raw_user_meta_data ->> 'nome'), ''), split_part(new.email, '@', 1)),
        new.email
    );
    return new;
end;
$$;

create trigger ao_criar_usuario
    after insert on auth.users
    for each row execute function public.criar_perfil_do_novo_usuario();


-- =============================================================================
-- 4. REGRAS DE NEGÓCIO NO BANCO (triggers)
-- =============================================================================

-- 4.1 Perfis: só a secretaria muda papel, status, curso e RA.
create function public.validar_perfil()
returns trigger
language plpgsql set search_path = ''
as $$
begin
    -- Comandos do administrador (SQL Editor) não passam por esta regra (D04).
    if current_user not in ('authenticated', 'anon') then
        return new;
    end if;
    if new.id <> old.id or new.email <> old.email then
        raise exception 'Não é permitido alterar o id ou o e-mail do perfil.';
    end if;
    if not public.eh_secretaria() and (
           new.papel is distinct from old.papel
        or new.status is distinct from old.status
        or new.curso_id is distinct from old.curso_id
        or new.ra is distinct from old.ra) then
        raise exception 'Apenas a secretaria pode alterar papel, status, curso ou RA.';
    end if;
    -- Quem já leciona ou já se matriculou não pode trocar de papel (integridade).
    if old.papel = 'professor' and new.papel is distinct from 'professor'
       and exists (select 1 from public.ofertas where professor_id = old.id) then
        raise exception 'Este professor leciona ofertas: troque o professor delas antes de mudar o papel.';
    end if;
    if old.papel = 'aluno' and new.papel is distinct from 'aluno'
       and exists (select 1 from public.matriculas where aluno_id = old.id) then
        raise exception 'Este aluno tem matrículas: não é possível mudar o papel dele.';
    end if;
    -- Curso e RA só fazem sentido para alunos.
    if new.papel is distinct from 'aluno' then
        new.curso_id := null;
        new.ra := null;
    end if;
    return new;
end;
$$;

create trigger antes_de_atualizar_perfil
    before update on public.perfis
    for each row execute function public.validar_perfil();


-- 4.2 Semestres: ciclo de vida PLANEJAMENTO → MATRICULAS_ABERTAS → ENCERRADO.
create function public.validar_semestre()
returns trigger
language plpgsql set search_path = ''
as $$
begin
    if tg_op = 'INSERT' then
        if new.status <> 'planejamento' then
            raise exception 'Todo semestre começa em planejamento.';
        end if;
        return new;
    end if;

    if new.status = old.status then
        if old.status = 'encerrado' then
            raise exception 'Semestre encerrado não pode ser alterado.';
        end if;
        return new;
    end if;

    -- HU07: abrir exige pelo menos uma oferta.
    if old.status = 'planejamento' and new.status = 'matriculas_abertas' then
        if not exists (select 1 from public.ofertas where semestre_id = new.id) then
            raise exception 'O semestre % não tem ofertas no currículo.', new.identificador;
        end if;
        return new;
    end if;

    -- HU08: encerrar só pela função encerrar_periodo.
    if old.status = 'matriculas_abertas' and new.status = 'encerrado' and public.modo_sistema() then
        return new;
    end if;

    raise exception 'Transição de semestre inválida: % → %.', old.status, new.status;
end;
$$;

create trigger antes_de_gravar_semestre
    before insert or update on public.semestres
    for each row execute function public.validar_semestre();

create function public.impedir_exclusao_semestre()
returns trigger
language plpgsql set search_path = ''
as $$
begin
    if old.status <> 'planejamento' then
        raise exception 'Só é possível excluir semestres em planejamento.';
    end if;
    return old;
end;
$$;

create trigger antes_de_excluir_semestre
    before delete on public.semestres
    for each row execute function public.impedir_exclusao_semestre();


-- 4.3 Ofertas: currículo só muda em planejamento; status só muda pelo sistema.
create function public.validar_oferta()
returns trigger
language plpgsql set search_path = ''
as $$
declare
    v_status_semestre text;
begin
    if tg_op = 'DELETE' then
        select status into v_status_semestre from public.semestres where id = old.semestre_id;
        -- Ao excluir um semestre em planejamento, as ofertas vão junto (cascade).
        if v_status_semestre is not null and v_status_semestre <> 'planejamento' then
            raise exception 'Ofertas só podem ser removidas com o semestre em planejamento.';
        end if;
        return old;
    end if;

    if tg_op = 'UPDATE' and new.status <> old.status and not public.modo_sistema() then
        raise exception 'O status da oferta é controlado pelo sistema.';
    end if;

    if tg_op = 'INSERT' or new.disciplina_id <> old.disciplina_id
       or new.professor_id <> old.professor_id or new.semestre_id <> old.semestre_id then
        select status into v_status_semestre from public.semestres where id = new.semestre_id;
        if v_status_semestre <> 'planejamento' then
            raise exception 'O currículo só pode ser alterado com o semestre em planejamento.';
        end if;
        if not exists (select 1 from public.perfis
                       where id = new.professor_id and papel = 'professor' and status = 'aprovado') then
            raise exception 'O professor informado não é um professor aprovado.';
        end if;
    end if;

    if tg_op = 'INSERT' then
        new.status := 'aberta';
    end if;
    return new;
end;
$$;

create trigger antes_de_gravar_oferta
    before insert or update or delete on public.ofertas
    for each row execute function public.validar_oferta();


-- 4.4 Matrículas: RN01, RN02, RN03, RN05, RN06 e transições de status.
create function public.validar_matricula()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
    v_aluno     public.perfis%rowtype;
    v_oferta    public.ofertas%rowtype;
    v_semestre  public.semestres%rowtype;
    v_tipo      text;
    v_curso     bigint;
    v_ativas    integer;
    v_limite    integer;
begin
    if tg_op = 'UPDATE' then
        if new.aluno_id <> old.aluno_id or new.oferta_id <> old.oferta_id then
            raise exception 'Não é permitido trocar o aluno ou a oferta de uma matrícula.';
        end if;
        if new.status = old.status then
            return new;
        end if;
        -- Efetivar ou não efetivar: só no encerramento.
        if public.modo_sistema() then
            return new;
        end if;
        -- O aluno só pode cancelar a própria matrícula ativa, dentro do período (HU10).
        if not (old.status = 'ativa' and new.status = 'cancelada') then
            raise exception 'Transição de matrícula inválida: % → %.', old.status, new.status;
        end if;
        select s.* into v_semestre
        from public.ofertas o join public.semestres s on s.id = o.semestre_id
        where o.id = old.oferta_id;
        if v_semestre.status <> 'matriculas_abertas'
           or public.hoje_sp() not between v_semestre.inicio_matriculas and v_semestre.fim_matriculas then
            raise exception 'Fora do período de matrículas: não é possível cancelar.';
        end if;
        return new;
    end if;

    -- INSERT ----------------------------------------------------------------
    new.status := 'ativa';
    new.criada_em := now();

    -- Trava o perfil do aluno para evitar dois cliques simultâneos burlando o limite.
    select * into v_aluno from public.perfis where id = new.aluno_id for update;
    if v_aluno.id is null or v_aluno.papel is distinct from 'aluno' or v_aluno.status <> 'aprovado' then
        raise exception 'Apenas alunos aprovados podem se matricular.';
    end if;

    -- Trava a oferta: só uma transação por vez disputa a última vaga (RN03).
    select * into v_oferta from public.ofertas where id = new.oferta_id for update;
    if v_oferta.id is null then
        raise exception 'Oferta não encontrada.';
    end if;

    select * into v_semestre from public.semestres where id = v_oferta.semestre_id;
    if v_semestre.status <> 'matriculas_abertas'
       or public.hoje_sp() not between v_semestre.inicio_matriculas and v_semestre.fim_matriculas then
        raise exception 'Fora do período de matrículas.';                       -- RN02
    end if;

    select tipo, curso_id into v_tipo, v_curso from public.disciplinas where id = v_oferta.disciplina_id;
    if v_curso <> v_aluno.curso_id then
        raise exception 'A disciplina não pertence ao curso do aluno.';         -- RN05
    end if;

    if v_oferta.status <> 'aberta'
       or (select count(*) from public.matriculas
           where oferta_id = v_oferta.id and status = 'ativa') >= 60 then
        raise exception 'Não há vagas nesta disciplina (máximo de 60 alunos).'; -- RN03
    end if;

    if exists (select 1 from public.matriculas
               where aluno_id = new.aluno_id and oferta_id = new.oferta_id and status = 'ativa') then
        raise exception 'O aluno já está matriculado nesta disciplina.';        -- RN06
    end if;

    select count(*) into v_ativas
    from public.matriculas m
    join public.ofertas o on o.id = m.oferta_id
    join public.disciplinas d on d.id = o.disciplina_id
    where m.aluno_id = new.aluno_id and m.status = 'ativa'
      and o.semestre_id = v_semestre.id and d.tipo = v_tipo;
    v_limite := case v_tipo when 'obrigatoria' then 4 else 2 end;
    if v_ativas >= v_limite then
        raise exception 'Limite de % disciplinas % atingido.',                  -- RN01
            v_limite, case v_tipo when 'obrigatoria' then 'obrigatórias' else 'optativas' end;
    end if;

    return new;
end;
$$;

create trigger antes_de_gravar_matricula
    before insert or update on public.matriculas
    for each row execute function public.validar_matricula();


-- 4.5 Depois de cada matrícula ou cancelamento, a oferta alterna entre ABERTA e LOTADA.
create function public.atualizar_status_oferta()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
    v_total integer;
begin
    -- No encerramento (modo sistema), o status final da oferta já foi decidido.
    if public.modo_sistema() then
        return null;
    end if;

    select count(*) into v_total
    from public.matriculas where oferta_id = new.oferta_id and status = 'ativa';

    perform set_config('app.modo_sistema', 'on', true);
    update public.ofertas
       set status = case when v_total >= 60 then 'lotada' else 'aberta' end
     where id = new.oferta_id and status in ('aberta', 'lotada');
    perform set_config('app.modo_sistema', 'off', true);
    return null;
end;
$$;

create trigger depois_de_gravar_matricula
    after insert or update of status on public.matriculas
    for each row execute function public.atualizar_status_oferta();


-- =============================================================================
-- 5. FUNÇÕES CHAMADAS PELO FRONT-END (supabase.rpc)
-- =============================================================================

-- HU08 / RN04: encerra o período numa única transação.
create function public.encerrar_periodo(p_semestre_id bigint)
returns table (oferta_id bigint, disciplina text, inscritos integer, status_final text)
language plpgsql security definer set search_path = ''
as $$
begin
    if not public.eh_secretaria() then
        raise exception 'Apenas a secretaria pode encerrar o período.';
    end if;
    if not exists (select 1 from public.semestres
                   where id = p_semestre_id and status = 'matriculas_abertas') then
        raise exception 'O semestre não está com matrículas abertas.';
    end if;

    perform set_config('app.modo_sistema', 'on', true);

    -- Ofertas com 3 ou mais inscritos ficam ativas; as demais, canceladas.
    update public.ofertas o
       set status = case when (select count(*) from public.matriculas m
                               where m.oferta_id = o.id and m.status = 'ativa') >= 3
                         then 'ativa' else 'cancelada' end
     where o.semestre_id = p_semestre_id;

    update public.matriculas m
       set status = case when o.status = 'ativa' then 'efetivada' else 'nao_efetivada' end
      from public.ofertas o
     where o.id = m.oferta_id and o.semestre_id = p_semestre_id and m.status = 'ativa';

    update public.semestres set status = 'encerrado' where id = p_semestre_id;

    perform set_config('app.modo_sistema', 'off', true);

    return query
        select o.id, d.nome,
               (select count(*)::integer from public.matriculas m
                 where m.oferta_id = o.id and m.status = 'efetivada'),
               o.status
          from public.ofertas o join public.disciplinas d on d.id = o.disciplina_id
         where o.semestre_id = p_semestre_id
         order by d.nome;
end;
$$;

-- HU11 / RN07: grava a notificação de cobrança com as disciplinas ativas do aluno.
-- Os itens são montados aqui no banco, para que não possam ser forjados pelo navegador.
create function public.confirmar_inscricao(p_semestre_id bigint)
returns public.notificacoes_cobranca
language plpgsql security definer set search_path = ''
as $$
declare
    v_semestre  public.semestres%rowtype;
    v_itens     jsonb;
    v_registro  public.notificacoes_cobranca;
begin
    if public.meu_papel() is distinct from 'aluno' then
        raise exception 'Apenas alunos aprovados podem confirmar inscrição.';
    end if;

    select * into v_semestre from public.semestres where id = p_semestre_id;
    if v_semestre.status is distinct from 'matriculas_abertas'
       or public.hoje_sp() not between v_semestre.inicio_matriculas and v_semestre.fim_matriculas then
        raise exception 'Fora do período de matrículas.';
    end if;

    select jsonb_agg(jsonb_build_object(
               'oferta_id', o.id, 'codigo', d.codigo, 'disciplina', d.nome, 'tipo', d.tipo)
               order by d.tipo, d.nome)
      into v_itens
      from public.matriculas m
      join public.ofertas o on o.id = m.oferta_id
      join public.disciplinas d on d.id = o.disciplina_id
     where m.aluno_id = auth.uid() and m.status = 'ativa' and o.semestre_id = p_semestre_id;

    if v_itens is null then
        raise exception 'Não há matrículas ativas para confirmar.';
    end if;

    insert into public.notificacoes_cobranca (aluno_id, semestre_id, itens)
    values (auth.uid(), p_semestre_id, v_itens)
    returning * into v_registro;
    return v_registro;
end;
$$;


-- HU09 / HU08: total de inscritos por oferta de um semestre.
-- O aluno não enxerga as matrículas dos colegas (RLS), mas precisa ver as vagas.
create function public.inscritos_por_oferta(p_semestre_id bigint)
returns table (oferta_id bigint, inscritos integer)
language sql stable security definer set search_path = ''
as $$
    select o.id,
           (select count(*)::integer from public.matriculas m
             where m.oferta_id = o.id and m.status in ('ativa', 'efetivada'))
      from public.ofertas o
     where o.semestre_id = p_semestre_id
       and public.meu_papel() is not null;
$$;


-- =============================================================================
-- 6. PERMISSÕES (GRANT)
-- O projeto não libera tabelas novas automaticamente, então liberamos aqui o
-- mínimo para o papel "authenticated". O RLS (bloco 7) decide QUAIS LINHAS.
-- Visitantes (anon) não acessam nenhuma tabela.
-- =============================================================================
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;

grant usage on schema public to authenticated;

grant select on public.cursos, public.disciplinas, public.semestres, public.ofertas,
                public.perfis, public.matriculas, public.notificacoes_cobranca to authenticated;

grant insert, update, delete on public.cursos, public.disciplinas,
                                public.semestres, public.ofertas to authenticated;

grant update (nome, papel, status, ra, curso_id) on public.perfis to authenticated;

grant insert (oferta_id) on public.matriculas to authenticated;
grant update (status)    on public.matriculas to authenticated;

-- Funções usadas pelas políticas e pelo front-end.
grant execute on function public.meu_papel(), public.eh_secretaria(), public.hoje_sp(),
                          public.modo_sistema(), public.professor_tem_aluno(uuid),
                          public.encerrar_periodo(bigint), public.confirmar_inscricao(bigint),
                          public.inscritos_por_oferta(bigint)
      to authenticated;


-- =============================================================================
-- 7. ROW LEVEL SECURITY (quais linhas cada papel vê e altera)
-- =============================================================================
alter table public.cursos                enable row level security;
alter table public.perfis                enable row level security;
alter table public.disciplinas           enable row level security;
alter table public.semestres             enable row level security;
alter table public.ofertas               enable row level security;
alter table public.matriculas            enable row level security;
alter table public.notificacoes_cobranca enable row level security;

-- Catálogo (cursos, disciplinas, semestres, ofertas): qualquer usuário aprovado lê;
-- só a secretaria altera.
create policy "aprovados leem cursos"       on public.cursos      for select to authenticated using (public.meu_papel() is not null);
create policy "secretaria insere cursos"    on public.cursos      for insert to authenticated with check (public.eh_secretaria());
create policy "secretaria altera cursos"    on public.cursos      for update to authenticated using (public.eh_secretaria()) with check (public.eh_secretaria());
create policy "secretaria exclui cursos"    on public.cursos      for delete to authenticated using (public.eh_secretaria());

create policy "aprovados leem disciplinas"    on public.disciplinas for select to authenticated using (public.meu_papel() is not null);
create policy "secretaria insere disciplinas" on public.disciplinas for insert to authenticated with check (public.eh_secretaria());
create policy "secretaria altera disciplinas" on public.disciplinas for update to authenticated using (public.eh_secretaria()) with check (public.eh_secretaria());
create policy "secretaria exclui disciplinas" on public.disciplinas for delete to authenticated using (public.eh_secretaria());

create policy "aprovados leem semestres"    on public.semestres   for select to authenticated using (public.meu_papel() is not null);
create policy "secretaria insere semestres" on public.semestres   for insert to authenticated with check (public.eh_secretaria());
create policy "secretaria altera semestres" on public.semestres   for update to authenticated using (public.eh_secretaria()) with check (public.eh_secretaria());
create policy "secretaria exclui semestres" on public.semestres   for delete to authenticated using (public.eh_secretaria());

create policy "aprovados leem ofertas"      on public.ofertas     for select to authenticated using (public.meu_papel() is not null);
create policy "secretaria insere ofertas"   on public.ofertas     for insert to authenticated with check (public.eh_secretaria());
create policy "secretaria altera ofertas"   on public.ofertas     for update to authenticated using (public.eh_secretaria()) with check (public.eh_secretaria());
create policy "secretaria exclui ofertas"   on public.ofertas     for delete to authenticated using (public.eh_secretaria());

-- Perfis: cada um vê o próprio (mesmo pendente, para saber o status);
-- todos os aprovados veem os professores (nome na lista de ofertas);
-- o professor vê os seus alunos (RN09); a secretaria vê e altera todos.
create policy "ver o proprio perfil"        on public.perfis for select to authenticated using (id = auth.uid());
create policy "aprovados veem professores"  on public.perfis for select to authenticated using (papel = 'professor' and public.meu_papel() is not null);
create policy "professor ve seus alunos"    on public.perfis for select to authenticated using (public.meu_papel() = 'professor' and public.professor_tem_aluno(id));
create policy "secretaria ve perfis"        on public.perfis for select to authenticated using (public.eh_secretaria());
create policy "secretaria altera perfis"    on public.perfis for update to authenticated using (public.eh_secretaria()) with check (public.eh_secretaria());

-- Matrículas: o aluno vê, cria e cancela as próprias; o professor vê as das suas ofertas;
-- a secretaria vê todas.
create policy "aluno ve suas matriculas"    on public.matriculas for select to authenticated using (aluno_id = auth.uid());
create policy "professor ve matriculas"     on public.matriculas for select to authenticated
    using (exists (select 1 from public.ofertas o where o.id = oferta_id and o.professor_id = auth.uid()));
create policy "secretaria ve matriculas"    on public.matriculas for select to authenticated using (public.eh_secretaria());
create policy "aluno se matricula"          on public.matriculas for insert to authenticated
    with check (aluno_id = auth.uid() and public.meu_papel() = 'aluno');
create policy "aluno cancela matricula"     on public.matriculas for update to authenticated
    using (aluno_id = auth.uid() and public.meu_papel() = 'aluno')
    with check (aluno_id = auth.uid() and status = 'cancelada');

-- Notificações: o aluno vê as próprias; a secretaria vê todas. Ninguém insere direto.
create policy "aluno ve suas notificacoes"      on public.notificacoes_cobranca for select to authenticated using (aluno_id = auth.uid());
create policy "secretaria ve notificacoes"      on public.notificacoes_cobranca for select to authenticated using (public.eh_secretaria());


-- =============================================================================
-- 8. DADOS DE EXEMPLO (fictícios)
-- Professores e alunos não entram aqui: eles nascem do cadastro na tela
-- (Supabase Auth) e são aprovados pela secretaria.
-- =============================================================================
insert into public.cursos (nome, creditos) values
    ('Engenharia de Software', 240),
    ('Ciência da Computação', 260);

insert into public.disciplinas (codigo, nome, tipo, curso_id) values
    ('ES101', 'Algoritmos e Estruturas de Dados I',     'obrigatoria', 1),
    ('ES102', 'Desenvolvimento de Interfaces Web',      'obrigatoria', 1),
    ('ES103', 'Modelagem de Software',                  'obrigatoria', 1),
    ('ES104', 'Banco de Dados',                         'obrigatoria', 1),
    ('ES105', 'Engenharia de Requisitos',               'obrigatoria', 1),
    ('ES201', 'Computação em Nuvem',                    'optativa',    1),
    ('ES202', 'Experiência do Usuário',                 'optativa',    1),
    ('ES203', 'Jogos Digitais',                         'optativa',    1),
    ('CC101', 'Cálculo I',                              'obrigatoria', 2),
    ('CC102', 'Geometria Analítica e Álgebra Linear',   'obrigatoria', 2),
    ('CC103', 'Programação Modular',                    'obrigatoria', 2),
    ('CC104', 'Arquitetura de Computadores',            'obrigatoria', 2),
    ('CC105', 'Matemática Discreta',                    'obrigatoria', 2),
    ('CC201', 'Inteligência Artificial',                'optativa',    2),
    ('CC202', 'Computação Gráfica',                     'optativa',    2),
    ('CC203', 'Teoria dos Grafos',                      'optativa',    2);

insert into public.semestres (identificador, inicio_matriculas, fim_matriculas) values
    ('2027/1', public.hoje_sp(), public.hoje_sp() + 30);


-- =============================================================================
-- 9. PERFIS DE CONTAS JÁ EXISTENTES
-- Se este arquivo for rodado de novo, as contas de Authentication continuam lá,
-- mas os perfis foram apagados no bloco 0. Aqui eles são recriados como pendentes.
-- =============================================================================
insert into public.perfis (id, nome, email)
select u.id,
       coalesce(nullif(trim(u.raw_user_meta_data ->> 'nome'), ''), split_part(u.email, '@', 1)),
       u.email
  from auth.users u
on conflict (id) do nothing;


-- =============================================================================
-- 10. PRIMEIRA SECRETARIA (D04) — rode SEPARADAMENTE, depois de se cadastrar na tela
-- Troque o e-mail pelo da conta que você criou e execute só estas linhas:
--
--   update public.perfis
--      set papel = 'secretaria', status = 'aprovado'
--    where email = 'seu-email@exemplo.com';
--
-- (Pelo SQL Editor você roda como administrador, então a regra
--  "apenas a secretaria altera papel" não bloqueia este comando.)
-- =============================================================================
