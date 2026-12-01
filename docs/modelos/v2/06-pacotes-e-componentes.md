# 📦 Diagramas de Pacotes e de Componentes

## Pacotes

A estrutura de pastas em `assets/js/` espelha este diagrama. As setas indicam "depende de / importa". **Não há dependências circulares.**

> As setas foram conferidas contra o código: um script lê todos os `import` dos 39 módulos e lista as dependências reais entre pacotes. Na v1 faltavam `services → utils` e `auth → utils` (as duas usam o tratamento de erros de `utils/erros.js`).

```mermaid
flowchart TB
    subgraph paginas [HTML - páginas]
        P[index · cadastro · aguardando<br/>aluno · professor<br/>secretaria-usuarios · secretaria-cursos<br/>secretaria-disciplinas · secretaria-semestres<br/>secretaria-cobrancas]
    end

    subgraph js [assets/js]
        controllers[controllers<br/><i>uma por página</i>]
        components[components<br/><i>navbar, tabelas, modais, alertas</i>]
        models[models<br/><i>regras e validações</i>]
        services[services<br/><i>acesso às tabelas</i>]
        auth[auth<br/><i>sessão e guarda de rotas</i>]
        api[api<br/><i>cliente supabase-js</i>]
        utils[utils<br/><i>datas, formatação, DOM</i>]
        config[config<br/><i>URL e chave publishable</i>]
    end

    P --> controllers
    controllers --> components
    controllers --> models
    controllers --> services
    controllers --> auth
    components --> utils
    models --> utils
    services --> api
    services --> utils
    auth --> api
    auth --> services
    auth --> utils
    api --> config
```

| Pacote | Responsabilidade | Exemplos de módulos |
|--------|------------------|---------------------|
| `controllers` | Liga a página aos dados: lê eventos, chama models e services, desenha com components. | `aluno.controller.js`, `secretaria-semestres.controller.js` |
| `components` | Pedaços de interface reutilizáveis, sem regra de negócio. | `navbar.js`, `alerta.js`, `tabela.js`, `modal-confirmacao.js` |
| `models` | Regras das classes do diagrama. Funções puras: recebem dados e respondem "pode / não pode, e por quê". | `aluno.js`, `oferta.js`, `semestre.js`, `matricula.js` |
| `services` | Consultas e gravações no Supabase, uma por tabela. | `matriculas.service.js`, `ofertas.service.js` |
| `auth` | Login, cadastro, logout, perfil da sessão e bloqueio de páginas por papel. | `sessao.js`, `guarda.js` |
| `api` | Cria e exporta o cliente único do Supabase. | `supabase.js` |
| `utils` | Funções genéricas, usadas por todos os pacotes. | `datas.js`, `formatar.js`, `dom.js`, `erros.js` |
| `config` | Configuração do projeto. | `config.js` |

## Componentes

```mermaid
flowchart LR
    subgraph navegador [Navegador do usuário]
        UI[Páginas HTML<br/>+ Bootstrap 5]
        APP[Aplicação JS<br/>ES Modules]
        SBJS[supabase-js]
        UI --> APP --> SBJS
    end

    CDN[(CDN jsDelivr<br/>Bootstrap 5.3.3, Bootstrap Icons,<br/>supabase-js v2)]
    CDN -.->|carrega| UI
    CDN -.->|carrega| SBJS

    subgraph supabase [Supabase - nuvem]
        AUTH[Supabase Auth<br/>login e senhas]
        REST[API REST<br/>PostgREST]
        PG[(PostgreSQL<br/>tabelas, triggers, RLS)]
        REST --> PG
        AUTH --> PG
    end

    COB[[Sistema de Cobranças<br/>externo - simulado pela<br/>tabela notificacoes_cobranca]]

    SBJS -->|HTTPS + JWT| AUTH
    SBJS -->|HTTPS + JWT| REST
    PG -.-> COB
```

| Componente | Tecnologia | Papel |
|------------|------------|-------|
| Páginas | HTML5, CSS3, Bootstrap 5 (CDN) | Interface responsiva |
| Aplicação JS | JavaScript ES Modules | Controllers, regras e chamadas ao banco |
| supabase-js | Biblioteca oficial v2 (CDN jsDelivr) | Comunicação com Auth e API REST, com a chave *publishable* |
| Supabase Auth | Serviço gerenciado | Senhas e sessões (JWT) |
| PostgreSQL | Banco do Supabase | Dados, regras críticas (triggers) e permissões (RLS) |
| Sistema de Cobranças | Simulado | Recebe as notificações de inscrição |
