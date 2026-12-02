# Diagrama de Componentes — Sistema de Matrículas

```mermaid
flowchart LR
    subgraph navegador [Navegador do usuário]
        UI[Páginas HTML<br/>+ Bootstrap 5]
        APP[Aplicação JS<br/>ES Modules]
        SBJS[supabase-js<br/>via CDN]
        UI --> APP --> SBJS
    end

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
| supabase-js | Biblioteca oficial (CDN) | Comunicação com Auth e API REST |
| Supabase Auth | Serviço gerenciado | Senhas e sessões (JWT) |
| PostgreSQL | Banco do Supabase | Dados, regras críticas (triggers) e permissões (RLS) |
| Sistema de Cobranças | Simulado | Recebe as notificações de inscrição |
