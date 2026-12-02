# Diagrama de Pacotes — Sistema de Matrículas

A estrutura de pastas em `assets/js/` espelha este diagrama. As setas indicam "depende de / importa". **Não há dependências circulares.**

```mermaid
flowchart TB
    subgraph paginas [HTML - páginas]
        P[index, cadastro, aguardando,<br/>aluno, professor,<br/>secretaria-*]
    end

    subgraph js [assets/js]
        controllers[controllers<br/><i>uma por página</i>]
        components[components<br/><i>navbar, tabelas, modais, alertas</i>]
        models[models<br/><i>regras e validações</i>]
        services[services<br/><i>acesso às tabelas</i>]
        auth[auth<br/><i>sessão e guarda de rotas</i>]
        api[api<br/><i>cliente supabase-js</i>]
        utils[utils<br/><i>datas, formatação, DOM</i>]
        config[config<br/><i>URL e chave anon</i>]
    end

    P --> controllers
    controllers --> components
    controllers --> models
    controllers --> services
    controllers --> auth
    components --> utils
    models --> utils
    services --> api
    auth --> api
    auth --> services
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
| `utils` | Funções genéricas. | `datas.js`, `formatar.js`, `dom.js` |
| `config` | Configuração do projeto. | `config.js` |
