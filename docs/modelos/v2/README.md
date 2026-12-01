# 🗂️ Modelos UML — Versão 2

| | |
|---|---|
| **Data** | 01/12/2026 |
| **Etapa do enunciado** | Projeto Estrutural |
| **Situação** | Entregue (tag `modelos-v2`) |
| **Versão anterior** | [v1](../v1/README.md) |

## O que esta versão contém

Modelos revisados ao criar a estrutura do projeto: as páginas, os módulos JavaScript com os stubs dos métodos e o banco de dados (`supabase/schema.sql`).

| # | Modelo | Arquivo | Imagem exportada |
|---|--------|---------|------------------|
| 1 | Diagrama de casos de uso | [01-casos-de-uso.md](./01-casos-de-uso.md) | [casos-de-uso.png](./img/casos-de-uso.png) |
| 2 | Histórias de usuário (HU01–HU14) | [02-historias-de-usuario.md](./02-historias-de-usuario.md) | — |
| 3 | Diagrama de classes | [03-diagrama-de-classes.md](./03-diagrama-de-classes.md) | [classes.png](./img/classes.png) |
| 4 | Diagramas de estados | [04-ciclo-de-vida.md](./04-ciclo-de-vida.md) | [semestre](./img/estados-semestre.png), [oferta](./img/estados-oferta.png), [matrícula](./img/estados-matricula.png), [cadastro](./img/estados-cadastro.png) |
| 4 | Diagramas de sequência | [04-ciclo-de-vida.md](./04-ciclo-de-vida.md) | [matrícula e confirmação](./img/sequencia-matricula.png), [encerramento](./img/sequencia-encerramento.png) |
| 5 | Modelo de dados | [05-modelo-de-dados.md](./05-modelo-de-dados.md) | [modelo-de-dados.png](./img/modelo-de-dados.png) |
| 6 | Diagramas de pacotes e de componentes | [06-pacotes-e-componentes.md](./06-pacotes-e-componentes.md) | [pacotes.png](./img/pacotes.png), [componentes.png](./img/componentes.png) |

## O que mudou em relação à versão anterior

| Modelo | Mudança | Por quê |
|--------|---------|---------|
| Diagrama de classes | Novos métodos: `Usuario.paginaInicial()`, `Usuario.validarCadastro()`, `Curso/Disciplina/Semestre.validar()`, `Oferta.vagasRestantes()`, `Matricula.estaAtiva()`, `NotificacaoCobranca.resumir()`. | Apareceram ao escrever os stubs: as telas precisam validar formulários, mostrar vagas e resumir notificações. Os de validação são estáticos (validam dados antes de o objeto existir). |
| Diagrama de classes | Nova tabela **"Onde cada método fica no código"**. | Cada método se divide em regra (`models/`), dados (`services/` ou `auth/`) e garantia no banco. A tabela liga cada método do diagrama ao nome exato da função. |
| Sequência da matrícula | Passa a mostrar nomes reais (`podeMatricular`, `matriculas.service.matricular`, triggers `validar_matricula` e `atualizar_status_oferta`) e a verificação do RLS. | Alinhar o diagrama com o código. |
| Sequência da confirmação | A notificação agora é criada pela função `confirmar_inscricao()` do banco, não pelo front-end. | Segurança: se o navegador montasse a lista de disciplinas, o aluno poderia alterar o que vai para a cobrança. O banco monta os itens a partir das matrículas reais (decisão D07). |
| Ciclo de vida | Novo diagrama de sequência do **encerramento do período**. | Mostra que tudo acontece numa única transação (D08). |
| Modelo de dados | Novas constraints (`aluno_aprovado_tem_curso_e_ra`, `aprovado_tem_papel`, `periodo_valido`), valor padrão `auth.uid()` em `matriculas.aluno_id` e nomes reais de índices. | Surgiram ao escrever o `schema.sql`. |
| Modelo de dados | Novas seções **Triggers e funções** e **Permissões**, incluindo a função `inscritos_por_oferta()`. | O aluno não pode ver as matrículas dos colegas (RLS), mas precisa ver as vagas. A função devolve só a contagem (D09). |
| Modelo de dados, pacotes e componentes | "Chave anon" passa a ser **chave publishable**. | O Supabase trocou o nome e o formato da chave pública (D06). |
| Pacotes | Novas setas `services → utils` e `auth → utils`; nomes completos das páginas. | As setas foram conferidas contra os `import` reais dos 39 módulos. Os dois pacotes usam `utils/erros.js`, e a v1 não mostrava isso. |
| Componentes | A CDN jsDelivr aparece como componente, com as versões fixadas. | O projeto depende dela para carregar Bootstrap e supabase-js. |
| Casos de uso e histórias | Sem mudanças. | — |
