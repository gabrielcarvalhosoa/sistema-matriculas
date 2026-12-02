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

## Fluxo da matrícula e da confirmação (sequência)

```mermaid
sequenceDiagram
    actor A as Aluno
    participant C as aluno.controller
    participant M as models/aluno.js
    participant S as services
    participant DB as Supabase (PostgreSQL + RLS)
    participant SC as Sistema de Cobranças

    A->>C: clica em "Matricular" na oferta
    C->>M: podeMatricular({ aluno, oferta, inscritos, matriculasAtivas, semestre, hoje })
    alt regra violada
        M-->>C: { ok: false, motivo }
        C-->>A: mensagem explicando o motivo
    else regras ok
        C->>S: matriculas.service.matricular(ofertaId)
        S->>DB: insert em matriculas (aluno_id = auth.uid())
        DB->>DB: RLS confere que é o próprio aluno
        DB->>DB: trigger validar_matricula confere RN01, RN02, RN03, RN05, RN06
        DB->>DB: trigger atualizar_status_oferta alterna aberta/lotada
        DB-->>S: matrícula criada (ou erro com a mensagem da regra)
        S-->>C: resultado
        C-->>A: lista e contadores atualizados
    end

    A->>C: clica em "Confirmar inscrição"
    C->>M: podeConfirmarInscricao(matriculasAtivas, semestre, hoje)
    C->>S: cobrancas.service.confirmarInscricao(semestreId)
    S->>DB: rpc confirmar_inscricao(p_semestre_id)
    DB->>DB: monta os itens a partir das matrículas ativas
    DB-->>SC: insert em notificacoes_cobranca (simulação)
    DB-->>C: notificação criada
    C-->>A: resumo enviado à cobrança
```

## Fluxo do encerramento do período (sequência)

```mermaid
sequenceDiagram
    actor Sec as Secretaria
    participant C as secretaria-semestres.controller
    participant M as models (semestre, oferta)
    participant S as semestres.service
    participant DB as Supabase (PostgreSQL)

    Sec->>C: clica em "Encerrar período"
    C->>M: podeEncerrar(semestre)
    C->>M: avaliarEncerramento(inscritos) para cada oferta
    C->>M: encerramentoAntecipado(semestre, hoje)
    C-->>Sec: prévia: quais ofertas serão ativadas ou canceladas (+ aviso se antecipado)
    Sec->>C: confirma
    C->>S: encerrarPeriodo(semestreId)
    S->>DB: rpc encerrar_periodo(p_semestre_id)
    Note over DB: uma única transação
    DB->>DB: ofertas com 3 ou mais inscritos → ativa, demais → cancelada
    DB->>DB: matrículas → efetivada ou nao_efetivada
    DB->>DB: semestre → encerrado
    DB-->>C: resultado por oferta
    C-->>Sec: resumo do encerramento
```

## Fluxo de acesso a uma página protegida (sequência)

Todas as páginas internas passam por este fluxo, em `controllers/pagina-protegida.js`. A página começa oculta e só aparece depois da guarda.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant P as controller da página
    participant PP as pagina-protegida.js
    participant G as auth/guarda.js
    participant S as auth/sessao.js
    participant M as models/usuario.js
    participant DB as Supabase (Auth + perfis)

    U->>P: abre aluno.html, professor.html ou secretaria-*.html
    P->>PP: prepararPagina({ papel, paginaAtiva })
    PP->>G: exigirPapel(papel)
    G->>S: obterPerfilAtual()
    S->>DB: auth.getSession() + perfis do usuário
    DB-->>S: perfil (ou nenhum)
    alt sem login
        G-->>U: redireciona para index.html
    else pendente ou recusado
        G->>M: estaAprovado(perfil) → false
        G-->>U: redireciona para aguardando.html
    else papel diferente
        G->>M: paginaInicial(perfil)
        G-->>U: redireciona para a página do próprio papel
    else acesso permitido
        G-->>PP: perfil
        PP-->>U: navbar com o nome e página visível
    end
```
