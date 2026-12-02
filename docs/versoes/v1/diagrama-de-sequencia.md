# Diagramas de Sequência — Sistema de Matrículas

## Matrícula

```mermaid
sequenceDiagram
    actor A as Aluno
    participant C as aluno.controller
    participant M as models (aluno, oferta, semestre)
    participant S as matriculas.service
    participant DB as Supabase (PostgreSQL + RLS)
    participant SC as Sistema de Cobranças

    A->>C: clica em "Matricular" na oferta
    C->>M: podeMatricular(aluno, oferta, matriculasAtuais, semestre)
    alt regra violada
        M-->>C: erro (período, vaga, limite ou duplicada)
        C-->>A: mensagem explicando o motivo
    else regras ok
        C->>S: criar(alunoId, ofertaId)
        S->>DB: insert em matriculas
        DB->>DB: trigger confere limite 4+2, vagas e período<br/>e atualiza status da oferta
        DB-->>S: matrícula criada (ou erro)
        S-->>C: resultado
        C-->>A: lista atualizada
    end

    A->>C: clica em "Confirmar inscrição"
    C->>S: confirmarInscricao(alunoId, semestreId)
    S->>DB: insert em notificacoes_cobranca (itens = disciplinas ativas)
    DB-->>SC: notificação registrada (simulação)
    C-->>A: resumo enviado à cobrança
```
