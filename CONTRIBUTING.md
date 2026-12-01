# 🤝 Guia de Contribuição

## Mensagens de commit

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

| Prefixo | Quando usar | Exemplo |
|---------|-------------|---------|
| `feat:` | Nova funcionalidade | `feat: matrícula do aluno com limite 4+2` |
| `fix:` | Correção de erro | `fix: cancelamento não liberava vaga da oferta` |
| `docs:` | Documentação e modelos UML | `docs: modelos v2 após projeto estrutural` |
| `style:` | Visual ou formatação, sem mudar comportamento | `style: tema azul-marinho na navbar` |
| `refactor:` | Reorganização de código sem mudar comportamento | `refactor: extrai validação de período para models/semestre.js` |
| `chore:` | Configuração e tarefas de manutenção | `chore: adiciona serve.json` |

## Padrão de código

- JavaScript em **ES Modules**, um pacote por responsabilidade em `assets/js/` (ver o diagrama de pacotes).
- **Sem dependências circulares:** `models` e `components` só importam de `utils`; `services` e `auth` acessam o banco por `api`.
- Funções de `models/` são **puras**: recebem dados e devolvem o resultado, sem acessar o banco nem a tela.
- Ids vindos de atributos HTML são texto: converta com `Number()` antes de comparar ou gravar.
- Declare o estado do módulo **antes** de qualquer `await` de topo que o use.
- **Nunca** coloque a chave `service_role` do Supabase no código.

## Versionamento dos modelos UML

O enunciado exige **todas as versões** dos modelos no repositório. Por isso:

1. **Nunca** altere uma versão já publicada (`docs/modelos/vN`).
2. Para mudar um modelo, copie a pasta da versão atual para `docs/modelos/vN+1` e altere só a cópia.
3. Preencha "O que mudou em relação à versão anterior" no `README.md` da nova pasta, com o motivo.
4. Exporte de novo as imagens de `img/`.
5. Atualize `docs/README.md`, `docs/decisoes.md` e os links do `README.md` principal.
6. Faça o commit (`docs: modelos vN+1 ...`) e crie a tag `modelos-vN+1`.
