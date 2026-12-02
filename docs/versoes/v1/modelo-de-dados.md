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
        uuid aluno_id FK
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

| Restrição | Onde | Regra |
|-----------|------|-------|
| `unique (semestre_id, disciplina_id)` em `ofertas` | Banco | RN10 |
| Índice único parcial `(aluno_id, oferta_id) where status = 'ativa'` em `matriculas` | Banco | RN06 (permite se matricular de novo depois de cancelar) |
| Índice único parcial em `semestres where status = 'matriculas_abertas'` | Banco | I03: só um semestre aberto |
| Trigger `antes de inserir` em `matriculas` | Banco | RN01, RN02, RN03, RN05 |
| Trigger `depois de inserir/atualizar` em `matriculas` | Banco | Atualiza `ofertas.status` entre aberta e lotada |
| Função `encerrar_periodo(semestre_id)` | Banco | RN04: ativa ou cancela as ofertas e efetiva as matrículas, numa única transação |
| Políticas RLS | Banco | RN08, RN09 e "cada aluno só vê e altera as próprias matrículas" |

## Por que algumas regras ficam no banco

A chave `anon` do Supabase fica visível no front-end, por definição. Qualquer pessoa com login pode chamar a API direto, sem passar pela nossa interface. Por isso, o que protege os dados são as **políticas RLS** e os **triggers**, não o JavaScript. O JavaScript repete as regras para mostrar mensagens claras antes de chamar o banco.
