# Diagrama de Pacotes — Sistema de Matrículas

A estrutura de pastas em `assets/js/` espelha este diagrama, e as páginas ficam em `public/`. As setas indicam "depende de / importa". **Não há dependências circulares.**

> As setas foram conferidas contra o código: um script lê todos os `import` dos módulos e lista as dependências reais entre pacotes.
> - **v2:** entraram `services → utils` e `auth → utils` (tratamento de erros de `utils/erros.js`).
> - **v3:** entrou `auth → models`: a guarda usa `estaAprovado()` e `paginaInicial()` de `models/usuario.js`, em vez de repetir a regra de quem vai para qual página.
> - **v3:** entrou `controllers → utils`, que existia desde a v2 e não estava desenhada (erro da v2).
> - **v3:** saíram `services → utils` e `auth → utils`. Elas só existiam por causa do utilitário `naoImplementado()` dos stubs, removido quando todos os métodos foram implementados.
> - **v4:** saiu o pacote `config` (e a seta `api → config`): a URL e a chave ficam no próprio `api/supabase-client.js`, como o `api-client.js` do Lab 02. O pacote `auth` passou a ser um módulo só (`auth.js`), e as páginas foram para `public/`.

```mermaid
flowchart TB
    subgraph paginas [public - páginas HTML]
        P[index · cadastro · aguardando<br/>aluno · professor<br/>secretaria-usuarios · secretaria-cursos<br/>secretaria-disciplinas · secretaria-semestres<br/>secretaria-cobrancas]
    end

    subgraph js [assets/js]
        controllers[controllers<br/><i>uma por página</i>]
        components[components<br/><i>navbar, tabelas, modais, alertas</i>]
        models[models<br/><i>regras e validações</i>]
        services[services<br/><i>acesso às tabelas</i>]
        auth[auth<br/><i>sessão e guarda de rotas</i>]
        api[api<br/><i>cliente supabase-js,<br/>URL e chave publishable</i>]
        utils[utils<br/><i>datas, formatação, DOM</i>]
    end

    P --> controllers
    controllers --> components
    controllers --> models
    controllers --> services
    controllers --> auth
    controllers --> utils
    components --> utils
    models --> utils
    services --> api
    auth --> api
    auth --> services
    auth --> models
```

| Pacote | Responsabilidade | Exemplos de módulos |
|--------|------------------|---------------------|
| `controllers` | Liga a página aos dados: lê eventos, chama models e services, desenha com components. Inclui `pagina-protegida.js`, que prepara todas as páginas internas (guarda + navbar). | `aluno-controller.js`, `secretaria-semestres-controller.js`, `pagina-protegida.js` |
| `components` | Pedaços de interface reutilizáveis, sem regra de negócio. | `navbar.js`, `alerta.js`, `tabela.js`, `modal-confirmacao.js` |
| `models` | Regras das classes do diagrama. Funções puras: recebem dados e respondem "pode / não pode, e por quê". | `aluno.js`, `oferta.js`, `semestre.js`, `matricula.js` |
| `services` | Consultas e gravações no Supabase, uma por tabela. | `matriculas-service.js`, `ofertas-service.js` |
| `auth` | Login, cadastro, logout, perfil da sessão e bloqueio de páginas por papel (usa as regras de `Usuario` em `models`). | `auth.js` |
| `api` | Cria e exporta o cliente único do Supabase, com a URL do projeto e a chave *publishable*. | `supabase-client.js` |
| `utils` | Funções genéricas, usadas por controllers, components e models. | `datas.js`, `formatar.js`, `dom.js`, `erros.js` |
