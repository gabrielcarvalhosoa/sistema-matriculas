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
| D06 | Chave do Supabase | Usar a chave **publishable** (`sb_publishable_...`), que substitui a antiga `anon` em projetos novos, com os mesmos privilégios. Os modelos v1 dizem "chave anon"; o termo será corrigido na v2. |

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
| 30/11/2026 | 2 | v2 (pendente) | Termo "chave anon" passa a ser "chave publishable" (D06). Entra junto com as mudanças do Projeto Estrutural. | Modelo de dados, pacotes e componentes |
