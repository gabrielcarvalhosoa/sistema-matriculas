# 🗂️ Modelos UML — Versão 3

| | |
|---|---|
| **Data** | 01/12/2026 |
| **Etapa do enunciado** | Implementação do protótipo e correção dos diagramas |
| **Situação** | Entregue (tag `modelos-v3`) |
| **Versão anterior** | [v2](../v2/README.md) |

## O que esta versão contém

Modelos atualizados com tudo o que mudou durante a implementação (Fases 4 a 8) e **conferidos contra o código final**:
- **Tabela método → código:** as 69 referências a funções, triggers e funções do banco foram verificadas por script; todas existem e são exportadas pelo módulo indicado.
- **Diagrama de pacotes:** as 12 setas são idênticas às dependências reais entre pacotes, extraídas dos `import` de todos os módulos.
- **Histórias de usuário:** todos os critérios estão marcados como cumpridos.

| # | Modelo | Arquivo | Imagem exportada |
|---|--------|---------|------------------|
| 1 | Diagrama de casos de uso | [01-casos-de-uso.md](./01-casos-de-uso.md) | [casos-de-uso.png](./img/casos-de-uso.png) |
| 2 | Histórias de usuário (HU01–HU14) | [02-historias-de-usuario.md](./02-historias-de-usuario.md) | — |
| 3 | Diagrama de classes | [03-diagrama-de-classes.md](./03-diagrama-de-classes.md) | [classes.png](./img/classes.png) |
| 4 | Diagramas de estados | [04-ciclo-de-vida.md](./04-ciclo-de-vida.md) | [semestre](./img/estados-semestre.png), [oferta](./img/estados-oferta.png), [matrícula](./img/estados-matricula.png), [cadastro](./img/estados-cadastro.png) |
| 4 | Diagramas de sequência | [04-ciclo-de-vida.md](./04-ciclo-de-vida.md) | [matrícula e confirmação](./img/sequencia-matricula.png), [encerramento](./img/sequencia-encerramento.png), [acesso a página protegida](./img/sequencia-acesso.png) |
| 5 | Modelo de dados | [05-modelo-de-dados.md](./05-modelo-de-dados.md) | [modelo-de-dados.png](./img/modelo-de-dados.png) |
| 6 | Diagramas de pacotes e de componentes | [06-pacotes-e-componentes.md](./06-pacotes-e-componentes.md) | [pacotes.png](./img/pacotes.png), [componentes.png](./img/componentes.png) |

## O que mudou em relação à versão anterior

| Modelo | Mudança | Por quê |
|--------|---------|---------|
| Histórias (HU03) | Novos critérios: a secretaria corrige nomes, um cadastro recusado pode ser aprovado depois e não se troca o papel de quem já tem vínculos. | Pedido do Gabriel durante a Fase 5 (D13) e regra de integridade encontrada na revisão (D14). |
| Histórias (HU08, HU11, HU12, HU13) | Critérios para o aviso de encerramento antecipado, o aviso de confirmação desatualizada, o histórico por semestre e o aviso de turma cancelada. | Comportamentos que surgiram na implementação e nos testes no Supabase real (D16–D19). |
| Histórias | Todos os critérios marcados `[x]`. | Implementados e conferidos (ver o [roteiro de testes](../../roteiro-de-testes.md)). |
| Casos de uso (UC03) | Descrição inclui "corrigir nomes". | D13. |
| Classes | Novos métodos: `Secretaria.corrigirNome()`, `Secretaria.validarNome()`, `Semestre.encerramentoAntecipado()`, `NotificacaoCobranca.estaDesatualizada()`. | Apareceram nas Fases 5, 6 e 7 (D13, D16, D18). |
| Classes | Tabela método → código atualizada e conferida por script. | Garantir o alinhamento modelo × código para a entrega. |
| Ciclo de vida | Novo diagrama de sequência do **acesso a uma página protegida**; o do encerramento ganhou o aviso de encerramento antecipado. | Documentar a guarda de páginas (D11) e o aviso (D18). |
| Modelo de dados | Regra de troca de papel com vínculos no trigger `validar_perfil` e nova seção **Migrações**. | D14 e D15 (migração 001). |
| Pacotes | Entrou `auth → models`. | A guarda usa as regras de `Usuario` em vez de repeti-las. |
| Pacotes | Entrou `controllers → utils`. | Existia desde a v2 e não estava desenhada: **erro da v2**, encontrado pela conferência automática. |
| Pacotes | Saíram `services → utils` e `auth → utils`. | Só existiam por causa do utilitário `naoImplementado()` dos stubs, removido quando todos os métodos foram implementados. |
| Pacotes | Módulo `controllers/pagina-protegida.js` descrito no pacote controllers. | Novo na Fase 4. |
| Estados, componentes | Sem mudanças. | — |
