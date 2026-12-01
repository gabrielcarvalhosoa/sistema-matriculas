# 🧪 Testes do banco de dados

Testes **opcionais** do [`schema.sql`](../schema.sql). Eles não são necessários para usar o sistema.

| Arquivo | Conteúdo |
|---------|----------|
| `simulacao-supabase.sql` | Cria num PostgreSQL comum o que o Supabase já tem: papéis `anon` e `authenticated`, tabela `auth.users` e função `auth.uid()`. |
| `testar_schema.py` | Instala o `schema.sql` duas vezes e roda 67 verificações, simulando cada papel (visitante, pendente, aluno, professor, secretaria) em requisições separadas. |

## Como rodar (Linux ou WSL, com PostgreSQL 15+ e Python 3)

```bash
createdb matriculas_teste   # ou use o banco padrão "postgres"
psql -f simulacao-supabase.sql
python3 testar_schema.py
```

O script se conecta com `psql -h /tmp/pgrun -U postgres`; ajuste a lista `PSQL` no início do arquivo para o seu ambiente.

> ⚠️ Rode só num banco local de testes, **nunca no Supabase**: o script apaga as tabelas e a tabela `auth.users`.
