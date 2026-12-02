# 🧭 Decisões e Regras de Negócio

Registro das decisões tomadas ao longo do projeto. Toda mudança feita durante o desenvolvimento entra aqui **e** gera uma nova versão dos modelos em [`modelos/`](./README.md).

## Definições iniciais (Fase 1)

| # | Tema | Decisão |
|---|------|---------|
| D01 | Identidade visual | Institucional sóbria: azul-marinho, branco e cinza, fonte sem serifa. |
| D02 | Criação de contas | O próprio usuário solicita o cadastro (Supabase Auth). A conta fica **pendente** até a secretaria aprovar e definir o papel (aluno ou professor). |
| D03 | Sistema de cobranças | Sistema externo simulado: ao confirmar a inscrição no semestre, o sistema grava um registro na tabela `notificacoes_cobranca`. A secretaria tem uma tela que lista essas notificações. |
| D04 | Primeira secretaria | Como ninguém pode se autopromover, a primeira conta de secretaria é definida diretamente no Supabase (comando SQL na Fase 3). |
| D05 | Deploy | Sem deploy: o front-end roda apenas localmente (`npx serve`). Banco e autenticação ficam no Supabase. |
| D06 | Chave do Supabase | Usar a chave **publishable** (`sb_publishable_...`), que substitui a antiga `anon` em projetos novos, com os mesmos privilégios. Os modelos v1 dizem "chave anon"; corrigido na v2. |
| D07 | Itens da cobrança | A notificação de cobrança é criada pela função `confirmar_inscricao()` do banco, que monta os itens a partir das matrículas ativas. O front-end não pode inserir notificações direto. |
| D08 | Encerramento | O encerramento do período é uma função do banco (`encerrar_periodo()`) que roda numa única transação: ou tudo é aplicado, ou nada. |
| D09 | Vagas para o aluno | O aluno não vê as matrículas dos colegas (RLS). As vagas restantes vêm da função `inscritos_por_oferta()`, que devolve só a contagem. |
| D10 | Dados de exemplo | O `schema.sql` cria 2 cursos, 16 disciplinas e o semestre 2027/1 (matrículas de hoje a hoje + 30 dias). Professores e alunos não entram nos dados de exemplo: são criados pelo cadastro na tela, como no uso real. |
| D11 | Guarda de páginas | Cada página interna começa oculta e só aparece depois que `auth/guarda.exigirPapel()` confirma login, aprovação e papel. Sem login → login; pendente ou recusado → aguardando; outro papel → página do próprio papel. |
| D12 | Mensagens de erro | Os erros do Supabase Auth e do PostgreSQL (registro duplicado, exclusão bloqueada por vínculo, falta de permissão) são traduzidos para português em `utils/erros.js`, pelo código e pelo nome da restrição. As mensagens das regras de negócio já vêm em português dos triggers do banco. |
| D13 | Correção de nomes | A secretaria pode corrigir o nome de qualquer usuário pela tela (pedido do Gabriel em 01/12/2026). Nas contas da secretaria, só o nome é editável: o papel dela não muda pela tela. |
| D14 | Troca de papel com vínculos | O banco impede trocar o papel de um professor que leciona ofertas ou de um aluno que tem matrículas, para que ofertas e matrículas não apontem para o papel errado. |
| D15 | Migrações | Mudanças no banco depois da instalação vão para `supabase/migracoes/NNN_nome.sql`, que alteram o banco sem apagar dados. O `schema.sql` também recebe a mudança, para instalações novas. |
| D16 | Confirmação desatualizada | Se o aluno matricular ou cancelar depois de confirmar a inscrição, a tela avisa que a cobrança enviada não corresponde mais às matrículas e pede uma nova confirmação. A regra fica em `NotificacaoCobranca.estaDesatualizada()`. |
| D17 | Histórico do aluno | O aluno escolhe o semestre numa lista (sem os semestres em planejamento). Em semestres fechados, só vê as matrículas e o status de cada turma (HU12). |
| D18 | Encerramento antecipado | A secretaria pode encerrar o período antes da data final. A prévia avisa que os alunos não poderão mais se matricular nem cancelar (`Semestre.encerramentoAntecipado()`). |
| D19 | Semestre padrão do professor | A tela do professor abre no semestre com matrículas abertas; sem ele, no último encerrado (turmas em andamento); só então em planejamento. |
| D20 | Cor da optativa | O selo "Optativa" usa azul-acinzentado claro com texto azul-marinho, no lugar do ciano padrão do Bootstrap. |
| D21 | Semestre fechado na tela do aluno | Em semestre fechado, os contadores somem, as matrículas são ordenadas por situação e a confirmação aparece como informação ("Última confirmação enviada em…"), com aviso se ela não incluir alterações posteriores. A comparação usa as matrículas não canceladas. |

## Interpretação do enunciado

| # | Trecho do enunciado | Interpretação adotada |
|---|---------------------|-----------------------|
| I01 | "4 disciplinas como 1ª opção (obrigatórias) e mais 2 alternativas (optativas)" | Cada disciplina tem um **tipo** (obrigatória ou optativa) definido pela secretaria. Por semestre, o aluno pode ter até 4 matrículas ativas em obrigatórias e até 2 em optativas. Todas são cursadas se a turma for ativada. |
| I02 | "A secretaria gera o currículo para cada semestre" | O currículo de um semestre é o conjunto de **ofertas**: cada oferta liga uma disciplina a um professor naquele semestre. |
| I03 | "Há períodos para efetuar matrículas" | Cada semestre tem uma data de início e de fim de matrículas e um status (planejamento → matrículas abertas → encerrado). Só um semestre pode estar com matrículas abertas por vez. |
| I04 | "Após um aluno se inscrever para um semestre, o sistema de cobranças é notificado" | O aluno escolhe as disciplinas e clica em **Confirmar inscrição**. Isso gera uma notificação com as disciplinas ativas dele. Se ele alterar as matrículas e confirmar de novo, uma nova notificação é gerada. |

## Regras de negócio

| # | Regra |
|---|-------|
| RN01 | Por semestre, o aluno pode ter no máximo **4** matrículas ativas em disciplinas obrigatórias e **2** em optativas. |
| RN02 | Matrícula e cancelamento só são permitidos com o semestre em **matrículas abertas** e com a data atual dentro do período. |
| RN03 | Uma oferta aceita no máximo **60** matrículas ativas. Ao atingir 60, fica **lotada** e não aceita novas matrículas. Um cancelamento libera a vaga e a oferta volta a **aberta**. |
| RN04 | No encerramento do período, a oferta com **3 ou mais** matrículas ativas fica **ativa** (vai ocorrer). Com menos de 3, fica **cancelada**. |
| RN05 | O aluno só pode se matricular em ofertas de disciplinas do **seu curso**. *(confirmada em 30/11/2026)* |
| RN06 | O aluno não pode ter duas matrículas ativas na mesma oferta. |
| RN07 | A confirmação da inscrição gera uma notificação de cobrança com as disciplinas ativas do aluno no semestre. Sem nenhuma matrícula ativa, não é possível confirmar. |
| RN08 | Só usuários **aprovados** acessam as funções do seu papel. Usuários pendentes ou recusados veem apenas uma tela de aviso. |
| RN09 | O professor vê apenas as ofertas em que leciona e os alunos matriculados nelas. |
| RN10 | Cada disciplina tem uma única oferta por semestre. |

## Mudanças durante o desenvolvimento

| Data | Fase | Versão dos modelos | Mudança | Diagramas afetados |
|------|------|--------------------|---------|--------------------|
| 30/11/2026 | 2 | v1 | Versão inicial dos modelos. | Todos |
| 01/12/2026 | 3 | v2 | Termo "chave anon" passa a ser "chave publishable" (D06). | Modelo de dados, pacotes e componentes |
| 01/12/2026 | 3 | v2 | Novos métodos e tabela método → código; notificação criada pelo banco (D07); sequência do encerramento (D08); função de vagas (D09); constraints, triggers e permissões documentados; setas de pacotes conferidas contra os imports. Detalhes em [modelos/v2](./modelos/v2/README.md). | Classes, ciclo de vida, dados, pacotes e componentes |
| 01/12/2026 | 4 | v3 | Nova dependência **auth → models**: a guarda usa `estaAprovado()` e `paginaInicial()` de `models/usuario.js`, em vez de repetir a regra. Novo módulo `controllers/pagina-protegida.js`, que prepara todas as páginas internas (guarda + navbar). | Pacotes; tabela método → código (Usuario.estaAprovado, paginaInicial) |
| 01/12/2026 | 5 | v3 | HU03 ganha o critério "A secretaria pode corrigir o nome de um usuário" (D13). Novos métodos `Secretaria.validarNome()` e serviço `perfis.service.renomear()`. Regra de integridade na troca de papel (D14), na migração 001. | Histórias (HU03), classes (Secretaria), tabela método → código, modelo de dados (trigger `validar_perfil`) |
| 01/12/2026 | 6 | v3 | Novo método `NotificacaoCobranca.estaDesatualizada()` (D16). `matriculas.service.listarMinhas` filtra pelo semestre com `!inner`. A página do aluno ganha seletor de semestre (D17). `models/aluno.js` usa `matricula`, `oferta` e `semestre` (dependências dentro do pacote models). | Classes (NotificacaoCobranca), tabela método → código, sequência da matrícula |
| 01/12/2026 | 7 | v3 | Novo método `Semestre.encerramentoAntecipado()` (D18). A tela do professor usa cartões por turma, em vez de acordeão, e só lista matrículas ativas ou efetivadas. Todos os stubs foram implementados, e o utilitário `naoImplementado()` foi removido. | Classes (Semestre), tabela método → código, sequência do encerramento |
| 01/12/2026 | 8 | v3 | Correções de usabilidade vistas no Supabase real: contadores escondidos em semestre fechado, ordenação por situação, confirmação desatualizada também depois do encerramento, motivo da turma cancelada (D21). Conferência automática: diagrama de pacotes corrigido (`controllers → utils` faltava desde a v2; `services → utils` e `auth → utils` deixaram de existir). Detalhes em [modelos/v3](./modelos/v3/README.md). | Histórias, classes, ciclo de vida, dados, pacotes |
