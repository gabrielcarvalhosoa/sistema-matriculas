# 🔄 Ciclos de Vida (Diagramas de Estados)

## Semestre

```mermaid
stateDiagram-v2
    [*] --> PLANEJAMENTO : secretaria cria o semestre
    PLANEJAMENTO --> PLANEJAMENTO : adicionar ou remover ofertas
    PLANEJAMENTO --> MATRICULAS_ABERTAS : abrirPeriodo()<br/>[tem ofertas e nenhum outro aberto]
    MATRICULAS_ABERTAS --> ENCERRADO : encerrarPeriodo()
    ENCERRADO --> [*]
```

## Oferta (disciplina no semestre)

```mermaid
stateDiagram-v2
    [*] --> ABERTA : incluída no currículo
    ABERTA --> LOTADA : 60ª matrícula ativa
    LOTADA --> ABERTA : cancelamento libera vaga
    ABERTA --> ATIVA : encerramento [inscritos >= 3]
    LOTADA --> ATIVA : encerramento
    ABERTA --> CANCELADA : encerramento [inscritos < 3]
    ATIVA --> [*]
    CANCELADA --> [*]
```

## Matrícula

```mermaid
stateDiagram-v2
    [*] --> ATIVA : matricular()<br/>[período aberto, vaga, limite 4+2]
    ATIVA --> CANCELADA : cancelar() [período aberto]
    ATIVA --> EFETIVADA : encerramento [oferta ATIVA]
    ATIVA --> NAO_EFETIVADA : encerramento [oferta CANCELADA]
    CANCELADA --> [*]
    EFETIVADA --> [*]
    NAO_EFETIVADA --> [*]
```

## Cadastro de usuário

```mermaid
stateDiagram-v2
    [*] --> PENDENTE : solicitarCadastro()
    PENDENTE --> APROVADO : secretaria aprova e define o papel
    PENDENTE --> RECUSADO : secretaria recusa
    RECUSADO --> APROVADO : secretaria revê a decisão
    APROVADO --> [*]
```

## Fluxo da matrícula (sequência)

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
