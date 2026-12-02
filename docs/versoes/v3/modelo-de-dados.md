# Modelo de Dados (Supabase / PostgreSQL) — Sistema de Matrículas

> As tabelas ficam no esquema `public`. As contas de login ficam em `auth.users`, gerenciada pelo Supabase Auth. A tabela `perfis` usa o mesmo `id` do usuário do Auth.

```mermaid
erDiagram
    AUTH_USERS ||--|| PERFIS : "id"
    PERFIS ||--o{ OFERTAS : "professor leciona"
    PERFIS ||--o{ MATRICULAS : "aluno faz"
    OFERTAS ||--o{ MATRICULAS : "recebe"
    SEMESTRES ||--o{ OFERTAS : "currículo"
    DISCIPLINAS ||--o{ OFERTAS : "oferecida em"
    CURSOS ||--o{ DISCIPLINAS : "possui"
    CURSOS ||--o{ PERFIS : "aluno pertence"
    PERFIS ||--o{ NOTIFICACOES_COBRANCA : "aluno gera"
    SEMESTRES ||--o{ NOTIFICACOES_COBRANCA : "referente a"

    AUTH_USERS {
        uuid id PK
        text email
    }
    PERFIS {
        uuid id PK "FK auth.users"
        text nome
        text email
        text papel "aluno | professor | secretaria | null"
        text status "pendente | aprovado | recusado"
        text ra "só aluno, único"
        int curso_id FK "só aluno"
        timestamptz criado_em
    }
    CURSOS {
        int id PK
        text nome "único"
        int creditos "maior que 0"
    }
    DISCIPLINAS {
        int id PK
        text codigo "único"
        text nome
        text tipo "obrigatoria | optativa"
        int curso_id FK
    }
    SEMESTRES {
        int id PK
        text identificador "único, ex. 2027/1"
        date inicio_matriculas
        date fim_matriculas
        text status "planejamento | matriculas_abertas | encerrado"
    }
    OFERTAS {
        int id PK
        int semestre_id FK
        int disciplina_id FK
        uuid professor_id FK
        text status "aberta | lotada | ativa | cancelada"
    }
    MATRICULAS {
        int id PK
        uuid aluno_id FK "padrão auth.uid()"
        int oferta_id FK
        text status "ativa | cancelada | efetivada | nao_efetivada"
        timestamptz criada_em
    }
    NOTIFICACOES_COBRANCA {
        int id PK
        uuid aluno_id FK
        int semestre_id FK
        jsonb itens "lista de disciplinas"
        timestamptz criada_em
    }
```

## Restrições importantes

> Os nomes abaixo são os mesmos de [`supabase/schema.sql`](../../../supabase/schema.sql).

| Restrição | Onde | Regra |
|-----------|------|-------|
| Constraint `aluno_aprovado_tem_curso_e_ra` em `perfis` | Banco | HU03: aluno aprovado precisa de curso e RA |
| Constraint `aprovado_tem_papel` em `perfis` | Banco | HU03 |
| Constraint `periodo_valido` em `semestres` | Banco | HU06: fim ≥ início |
| `unique (semestre_id, disciplina_id)` em `ofertas` (`uma_oferta_por_disciplina`) | Banco | RN10 |
| Índice `uma_matricula_ativa_por_oferta`: único parcial `(aluno_id, oferta_id) where status = 'ativa'` | Banco | RN06 (permite se matricular de novo depois de cancelar) |
| Índice `um_semestre_aberto`: único parcial em `semestres where status = 'matriculas_abertas'` | Banco | I03: só um semestre aberto |

## Triggers e funções

| Nome | Tipo | Regra |
|------|------|-------|
| `ao_criar_usuario` → `criar_perfil_do_novo_usuario()` | Trigger em `auth.users` | HU01, D02: cria o perfil pendente no cadastro |
| `antes_de_atualizar_perfil` → `validar_perfil()` | Trigger em `perfis` | Só a secretaria muda papel, status, curso e RA; professor que leciona e aluno com matrículas não trocam de papel (D14, migração 001) |
| `antes_de_gravar_semestre` → `validar_semestre()` | Trigger em `semestres` | Ciclo de vida do semestre; HU07 exige ofertas para abrir |
| `antes_de_excluir_semestre` → `impedir_exclusao_semestre()` | Trigger em `semestres` | Só exclui em planejamento |
| `antes_de_gravar_oferta` → `validar_oferta()` | Trigger em `ofertas` | Currículo só muda em planejamento; professor precisa ser aprovado; status controlado pelo sistema |
| `antes_de_gravar_matricula` → `validar_matricula()` | Trigger em `matriculas` | RN01, RN02, RN03, RN05, RN06 e transições de status |
| `depois_de_gravar_matricula` → `atualizar_status_oferta()` | Trigger em `matriculas` | Oferta alterna entre aberta e lotada |
| `encerrar_periodo(p_semestre_id)` | Função (rpc) | HU08, RN04, numa única transação |
| `confirmar_inscricao(p_semestre_id)` | Função (rpc) | HU11, RN07: os itens são montados no banco |
| `inscritos_por_oferta(p_semestre_id)` | Função (rpc) | HU08, HU09: total de inscritos sem expor as matrículas dos colegas |
| `meu_papel()`, `eh_secretaria()`, `professor_tem_aluno()` | Funções auxiliares | Usadas pelas políticas RLS (RN08, RN09) |

## Migrações

Mudanças feitas no banco depois da primeira instalação ficam em `supabase/migracoes/` e não apagam dados (D15). O `schema.sql` já inclui todas elas.

| Migração | Fase | Mudança |
|----------|------|---------|
| `001_papel_com_vinculos.sql` | 5 | Regra de troca de papel com vínculos no trigger `validar_perfil` |

## Permissões

| Papel do Supabase | Acesso |
|-------------------|--------|
| `anon` (visitante) | Nenhuma tabela |
| `authenticated` (logado) | Leitura das tabelas, escrita no catálogo e nas matrículas, sempre filtradas pelas políticas RLS abaixo |

| Tabela | Quem lê | Quem altera |
|--------|---------|-------------|
| `cursos`, `disciplinas`, `semestres`, `ofertas` | Qualquer usuário aprovado | Secretaria |
| `perfis` | O próprio usuário; professores visíveis a todos os aprovados; o professor vê seus alunos; a secretaria vê todos | Secretaria |
| `matriculas` | O próprio aluno; o professor da oferta; a secretaria | O aluno cria e cancela as próprias |
| `notificacoes_cobranca` | O próprio aluno; a secretaria | Ninguém direto (só a função `confirmar_inscricao`) |

## Por que algumas regras ficam no banco

A chave *publishable* do Supabase (`sb_publishable_...`, que substituiu a antiga `anon`) fica visível no front-end, por definição. Qualquer pessoa com login pode chamar a API direto, sem passar pela nossa interface. Por isso, o que protege os dados são as **políticas RLS** e os **triggers**, não o JavaScript. O JavaScript repete as regras para mostrar mensagens claras antes de chamar o banco.
