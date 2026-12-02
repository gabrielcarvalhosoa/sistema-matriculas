# Diagramas de Sequência — Sistema de Matrículas

## Matrícula e confirmação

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

## Encerramento do período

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

## Acesso a uma página protegida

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
