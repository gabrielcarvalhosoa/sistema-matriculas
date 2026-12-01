-- =============================================================================
-- Migração 001 — Fase 5 (01/12/2026)
-- Impede trocar o papel de um professor que leciona ofertas, ou de um aluno
-- que tem matrículas. Sem isso, ofertas poderiam apontar para quem não é
-- mais professor.
--
-- Como usar: SQL Editor → New query → colar este arquivo → Run.
-- Não apaga dados. (O schema.sql já contém esta mudança para instalações novas.)
-- =============================================================================

create or replace function public.validar_perfil()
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
