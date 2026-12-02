<!-- README baseado no template do Prof. Dr. João Paulo Aramuni, adaptado ao Sistema de Matrículas (Laboratório 03 - DIW) -->

---

# 🎓 Sistema de Matrículas 👨‍💻

> [!NOTE]
> Matrículas de uma universidade pela Internet: a secretaria monta o currículo do semestre, os alunos se matriculam dentro do período com as regras aplicadas automaticamente, os professores consultam suas turmas e o sistema de cobranças é notificado a cada inscrição.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        O <b>Sistema de Matrículas</b> informatiza o processo de matrículas de uma universidade. A <i>secretaria</i> mantém cursos, disciplinas e usuários e gera o currículo de cada semestre; os <i>alunos</i> se matriculam em até <b>4 disciplinas obrigatórias e 2 optativas</b> durante o período de matrículas; os <i>professores</i> consultam os alunos de cada disciplina; e o <i>sistema de cobranças</i> é notificado quando o aluno confirma a inscrição. Uma disciplina só acontece com pelo menos <b>3</b> inscritos e aceita no máximo <b>60</b>. A interface é construída com <b>HTML5, CSS3, JavaScript e Bootstrap 5</b>, e os dados e a autenticação ficam no <b>Supabase</b> (PostgreSQL + Supabase Auth), com as regras críticas garantidas no próprio banco. Projeto desenvolvido para o <i>Laboratório 03</i> da disciplina de <b>Desenvolvimento de Interfaces Web (DIW)</b> da PUC Minas, mantendo <b>todas as versões dos modelos UML</b> no repositório.
      </div>
    </td>
    <td>
      <div>
        <img src="assets/img/logo.png" alt="Logo do Sistema de Matrículas" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

✅ **Concluído** — modelagem em quatro versões (v1 a v4) e protótipo funcional com as 14 histórias de usuário (secretaria, aluno, professor e cobranças), entregues como Laboratório 03.

![Versão](https://img.shields.io/badge/Versão-v1.0.0-1f3a5f?style=for-the-badge) ![Modelos UML](https://img.shields.io/badge/Modelos_UML-v4-1f3a5f?style=for-the-badge&logo=mermaid&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-1f3a5f?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1f3a5f?style=for-the-badge&logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-1f3a5f?style=for-the-badge&logo=javascript&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-1f3a5f?style=for-the-badge&logo=bootstrap&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_+_Auth-1f3a5f?style=for-the-badge&logo=supabase&logoColor=white) ![Licença](https://img.shields.io/badge/Licença-MIT-1f3a5f?style=for-the-badge&logo=opensourceinitiative&logoColor=white)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Diagramas](#diagramas)
  - [Versões dos modelos UML](#versões-dos-modelos-uml)
  - [Decisões de projeto](#decisões-de-projeto)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação de Dependências](#-instalação-de-dependências)
  - [Inicialização do Banco de Dados (Supabase)](#-inicialização-do-banco-de-dados-supabase)
  - [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
  - [Aplicação Web](#-aplicação-web)
  - [Exemplo de Saída no Terminal (testes)](#-exemplo-de-saída-no-terminal-testes)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 🌐 **Demo Online:** não publicada; o front-end roda localmente (veja [Como Executar a Aplicação](#-como-executar-a-aplicação)).
  > 💻 **Descrição:** o site é estático e roda com `npx serve`; o banco de dados e a autenticação ficam na nuvem do Supabase.
* 📖 **Documentação:** [Modelagem UML na pasta `docs/`](./docs)
  > 📚 **Descrição:** casos de uso, histórias de usuário, diagramas de classes (com ciclos de vida), sequência, pacotes e componentes, modelo de dados e as versões anteriores em `docs/versoes/`.
* 📘 **Template deste README:** [template_README.md](https://github.com/joaopauloaramuni/desenvolvimento-de-interfaces-web/blob/main/TEMPLATES/template_README.md)

---

## 📝 Sobre o Projeto

**Por que existe:** a universidade fazia as matrículas sem um sistema e quer informatizar o processo, da montagem do currículo até a cobrança.

**Qual problema resolve:** sem um sistema, controlar limites de disciplinas, vagas, prazos e turmas que não atingem o mínimo de alunos é trabalhoso e sujeito a erro. O sistema aplica essas regras automaticamente e mantém secretaria, alunos, professores e cobrança olhando para os mesmos dados.

**Contexto:** projeto acadêmico do **Laboratório 03** de DIW (PUC Minas). Os cursos, as disciplinas e as pessoas são fictícios.

**Onde pode ser utilizado:** em qualquer instituição de ensino com matrículas por semestre, mínimo e máximo de alunos por turma e cobrança por disciplina.

**Valor entregue:**
- à **secretaria**: cadastros, currículo e período de matrículas num só lugar, com prévia do resultado antes de encerrar o período;
- ao **aluno**: matrícula sozinho, com vagas e limites visíveis e o motivo de cada bloqueio;
- ao **professor**: lista de alunos de cada turma e aviso das turmas que podem ser canceladas;
- ao **sistema de cobranças**: as disciplinas de cada aluno assim que ele confirma a inscrição.

**Regras de negócio** (do enunciado; garantidas no JavaScript e no banco):

| # | Regra |
|---|-------|
| RN01 | Por semestre, o aluno pode ter no máximo **4** matrículas ativas em disciplinas obrigatórias e **2** em optativas. |
| RN02 | Matrícula e cancelamento só são permitidos com o semestre em **matrículas abertas** e com a data atual dentro do período. |
| RN03 | Uma oferta aceita no máximo **60** matrículas ativas. Ao atingir 60, fica **lotada** e não aceita novas matrículas. Um cancelamento libera a vaga e a oferta volta a **aberta**. |
| RN04 | No encerramento do período, a oferta com **3 ou mais** matrículas ativas fica **ativa** (vai ocorrer). Com menos de 3, fica **cancelada**. |
| RN05 | O aluno só pode se matricular em ofertas de disciplinas do **seu curso**. |
| RN06 | O aluno não pode ter duas matrículas ativas na mesma oferta. |
| RN07 | A confirmação da inscrição gera uma notificação de cobrança com as disciplinas ativas do aluno no semestre. Sem nenhuma matrícula ativa, não é possível confirmar. |
| RN08 | Só usuários **aprovados** acessam as funções do seu papel. Usuários pendentes ou recusados veem apenas uma tela de aviso. |
| RN09 | O professor vê apenas as ofertas em que leciona e os alunos matriculados nelas. |
| RN10 | Cada disciplina tem uma única oferta por semestre. |

**Interpretações do enunciado:**

| # | Trecho do enunciado | Interpretação adotada |
|---|---------------------|-----------------------|
| I01 | "4 disciplinas como 1ª opção (obrigatórias) e mais 2 alternativas (optativas)" | Cada disciplina tem um **tipo** (obrigatória ou optativa) definido pela secretaria. Por semestre, o aluno pode ter até 4 matrículas ativas em obrigatórias e até 2 em optativas. Todas são cursadas se a turma for ativada. |
| I02 | "A secretaria gera o currículo para cada semestre" | O currículo de um semestre é o conjunto de **ofertas**: cada oferta liga uma disciplina a um professor naquele semestre. |
| I03 | "Há períodos para efetuar matrículas" | Cada semestre tem uma data de início e de fim de matrículas e um status (planejamento → matrículas abertas → encerrado). Só um semestre pode estar com matrículas abertas por vez. |
| I04 | "Após um aluno se inscrever para um semestre, o sistema de cobranças é notificado" | O aluno escolhe as disciplinas e clica em **Confirmar inscrição**. Isso gera uma notificação com as disciplinas ativas dele. Se ele alterar as matrículas e confirmar de novo, uma nova notificação é gerada. |

---

## ✨ Funcionalidades Principais

- 🔐 **Cadastro e Login (Supabase Auth):** novas contas ficam pendentes até a secretaria aprovar e definir o papel; cada página só abre para o papel certo.
- 🗂️ **Gerenciamento de CRUD:** cursos (nome e créditos), disciplinas (obrigatórias ou optativas) e usuários (aprovação, papel, curso, RA e correção de nome).
- 📅 **Currículo e período de matrículas:** criação do semestre, escolha das disciplinas oferecidas e dos professores, abertura do período.
- 📝 **Matrícula do aluno:** até 4 obrigatórias e 2 optativas, com controle de vagas (máximo de 60) e cancelamento dentro do período.
- 📨 **Notificação ao sistema de cobranças:** gerada quando o aluno confirma a inscrição, com aviso quando a confirmação fica desatualizada e tela de consulta para a secretaria.
- ✅ **Encerramento do período:** prévia das turmas que serão ativadas (3 ou mais inscritos) ou canceladas, aviso de encerramento antecipado e execução numa única transação do banco.
- 👩‍🏫 **Consulta do professor:** cada turma com o total, a situação e a lista de alunos (nome, RA e e-mail).
- 🗓️ **Histórico do aluno:** matrículas efetivadas e não efetivadas de semestres anteriores.
- 🎨 **Identidade institucional:** azul-marinho, branco e cinza, sobre as variáveis do Bootstrap.

---

## 📖 Histórias de Usuário

Formato: **Como** [ator], **quero** [ação], **para** [benefício]. Todos os critérios foram implementados e conferidos (veja [Testes](#-testes)). Os casos de uso correspondentes estão em [docs/casos-de-uso.md](./docs/casos-de-uso.md).

### HU01 — Solicitar cadastro (UC01)
**Como** visitante, **quero** criar uma conta com nome, e-mail e senha, **para** poder acessar o sistema depois de aprovado.
- [x] O formulário exige nome, e-mail válido e senha com pelo menos 6 caracteres.
- [x] A conta é criada no Supabase Auth com status **pendente**.
- [x] Um e-mail já cadastrado mostra mensagem de erro.
- [x] Após o cadastro, o usuário vê um aviso de que precisa aguardar a aprovação da secretaria.

### HU02 — Fazer login (UC02)
**Como** usuário, **quero** entrar com e-mail e senha, **para** acessar as funções do meu papel.
- [x] Credenciais inválidas mostram mensagem de erro, sem revelar qual campo está errado.
- [x] Usuário aprovado é levado à página inicial do seu papel (aluno, professor ou secretaria).
- [x] Usuário pendente ou recusado vê apenas a tela de aviso.
- [x] Páginas de um papel não abrem para usuários de outro papel nem sem login.
- [x] Há um botão **Sair** em todas as páginas internas.

### HU03 — Aprovar cadastros (UC03)
**Como** secretaria, **quero** aprovar ou recusar cadastros pendentes e definir o papel de cada pessoa, **para** controlar quem acessa o sistema.
- [x] A lista mostra os cadastros pendentes com nome, e-mail e data.
- [x] Ao aprovar como **aluno**, é obrigatório escolher o curso e informar o número de matrícula (RA).
- [x] Ao aprovar como **professor**, basta confirmar o papel.
- [x] Recusar muda o status para **recusado**, e a pessoa não acessa o sistema.
- [x] É possível editar o papel, o curso e o RA de usuários já aprovados.
- [x] A secretaria pode corrigir o nome de qualquer usuário. Nas contas da secretaria, só o nome é editável.
- [x] Um cadastro recusado pode ser aprovado depois.
- [x] Não é possível trocar o papel de um professor que leciona ou de um aluno que tem matrículas.

### HU04 — Manter cursos (UC04)
**Como** secretaria, **quero** cadastrar, editar e excluir cursos com nome e número de créditos, **para** organizar as disciplinas.
- [x] Nome e créditos (inteiro positivo) são obrigatórios.
- [x] Não é possível excluir um curso que tenha disciplinas ou alunos vinculados.

### HU05 — Manter disciplinas (UC05)
**Como** secretaria, **quero** cadastrar, editar e excluir disciplinas de um curso, indicando se são obrigatórias ou optativas, **para** compor o currículo.
- [x] Código, nome, tipo e curso são obrigatórios. O código é único.
- [x] A lista pode ser filtrada por curso e por tipo.
- [x] Não é possível excluir uma disciplina que já tenha ofertas.

### HU06 — Gerar o currículo do semestre (UC06)
**Como** secretaria, **quero** criar um semestre e escolher quais disciplinas serão oferecidas e por qual professor, **para** que os alunos possam se matricular.
- [x] O semestre tem identificador (ex.: 2027/1), data de início e data de fim das matrículas. O fim não pode ser antes do início.
- [x] Cada oferta liga uma disciplina a um professor. A mesma disciplina não pode ser oferecida duas vezes no mesmo semestre.
- [x] Ofertas só podem ser adicionadas ou removidas enquanto o semestre está em **planejamento**.

### HU07 — Abrir o período de matrículas (UC07)
**Como** secretaria, **quero** abrir o período de matrículas de um semestre, **para** liberar as inscrições.
- [x] Só é possível abrir um semestre em planejamento que tenha pelo menos uma oferta.
- [x] Não pode haver dois semestres com matrículas abertas ao mesmo tempo.

### HU08 — Encerrar o período de matrículas (UC08)
**Como** secretaria, **quero** encerrar o período de matrículas, **para** saber quais disciplinas vão ocorrer.
- [x] Antes de confirmar, o sistema mostra quantos inscritos cada oferta tem e qual será o resultado.
- [x] Se o período ainda não terminou, a prévia avisa que o encerramento é antecipado.
- [x] Ofertas com 3 ou mais inscritos ficam **ativas**. As demais ficam **canceladas**.
- [x] Matrículas em ofertas ativas ficam **efetivadas**. Em ofertas canceladas, ficam **não efetivadas**.
- [x] Depois de encerrado, o semestre não aceita matrículas nem cancelamentos.

### HU09 — Matricular-se em disciplinas (UC09)
**Como** aluno, **quero** escolher disciplinas do meu curso no semestre aberto, **para** cursá-las no semestre seguinte.
- [x] A lista mostra apenas ofertas do semestre aberto e do meu curso, com tipo, professor e vagas restantes.
- [x] O sistema bloqueia a 5ª obrigatória e a 3ª optativa, com mensagem explicando o limite.
- [x] Ofertas lotadas (60 inscritos) aparecem desabilitadas.
- [x] Fora do período de matrículas, o botão de matrícula não aparece e o servidor também recusa.
- [x] Não é possível se matricular duas vezes na mesma oferta.

### HU10 — Cancelar matrícula (UC10)
**Como** aluno, **quero** cancelar uma matrícula feita antes, **para** trocar de disciplina dentro do período.
- [x] O cancelamento pede confirmação.
- [x] Só é permitido durante o período de matrículas.
- [x] A vaga é liberada e, se a oferta estava lotada, volta a aceitar matrículas.

### HU11 — Confirmar inscrição no semestre (UC11)
**Como** aluno, **quero** confirmar minha inscrição, **para** que o sistema de cobranças saiba quais disciplinas devo pagar.
- [x] O botão só fica ativo com pelo menos uma matrícula ativa e durante o período.
- [x] A confirmação grava uma notificação de cobrança com as disciplinas ativas e a data.
- [x] Se eu alterar as matrículas depois, a tela avisa que a confirmação ficou desatualizada; posso confirmar de novo, e uma nova notificação é gerada.
- [x] Recebo uma mensagem de sucesso com o resumo enviado.

### HU12 — Consultar minhas matrículas (UC12)
**Como** aluno, **quero** ver minhas matrículas por semestre, **para** acompanhar o status de cada turma.
- [x] A lista mostra disciplina, tipo, professor, status da matrícula e status da oferta.
- [x] Durante o período, os contadores mostram quantas obrigatórias (de 4) e optativas (de 2) estão em uso.
- [x] Posso escolher o semestre e ver as matrículas de semestres já encerrados (efetivadas ou não efetivadas).

### HU13 — Consultar alunos matriculados (UC13)
**Como** professor, **quero** ver a lista de alunos matriculados em cada disciplina que leciono, **para** me preparar para as turmas.
- [x] Aparecem apenas as ofertas em que sou o professor.
- [x] Para cada oferta, vejo o total de inscritos e a lista com nome, RA e e-mail dos alunos com matrícula ativa ou efetivada.
- [x] Turmas com menos de 3 alunos avisam que serão canceladas no encerramento; turmas canceladas explicam o motivo.

### HU14 — Consultar notificações de cobrança (UC14)
**Como** secretaria, **quero** ver as notificações enviadas ao sistema de cobranças, **para** conferir o que foi cobrado de cada aluno.
- [x] A lista mostra aluno, semestre, data e disciplinas de cada notificação, da mais recente para a mais antiga.
- [x] É possível filtrar por semestre.

---

## 🛠 Tecnologias Utilizadas

As seguintes ferramentas, frameworks e bibliotecas foram utilizados na construção deste projeto.

### 💻 Front-end

* **Estrutura e lógica:** HTML5, CSS3 e JavaScript (ES Modules), sem etapa de build
* **Interface:** Bootstrap 5.3.3 e Bootstrap Icons 1.11.3 (via CDN jsDelivr)
* **Estilização:** tema próprio em CSS (`assets/css/theme.css`), sobre as variáveis do Bootstrap
* **Acesso aos dados:** biblioteca oficial `supabase-js` v2 (via CDN)

### 🖥️ Back-end (BaaS)

* **Plataforma:** Supabase
* **Banco de Dados:** PostgreSQL, com as regras críticas em triggers e funções (`supabase/schema.sql`)
* **Autenticação e Autorização:** Supabase Auth (e-mail e senha, JWT) e políticas RLS (Row Level Security)

### ⚙️ Infraestrutura & DevOps

* **Servidor local:** `serve` (via `npx`), configurado por `serve.json`
* **Testes:** executor nativo do Node (`node --test`) e PostgreSQL local para os testes do banco
* **Controle de versão:** Git e GitHub, com tags para cada versão dos modelos UML
* **Modelagem:** Mermaid (renderizado pelo GitHub)

---

## 🏗 Arquitetura

O front-end é estático e fala direto com o Supabase, que fornece o banco, a API REST e a autenticação. O JavaScript fica em `assets/js/`, em pacotes que espelham o [diagrama de pacotes](./docs/diagrama-de-pacotes.md):

1. **Construção dinâmica das páginas:** `public/` (páginas HTML), `controllers` (uma por página, mais `pagina-protegida.js`) e `components` (navbar, tabelas, alertas e modal de confirmação).
2. **Regras e dados:** `models` (as regras de cada classe do diagrama, como funções puras), `services` (consultas e gravações, uma por tabela) e `auth` (cadastro, login, logout e bloqueio de páginas por papel).
3. **Integração:** `api` (cliente único do `supabase-js`, com a URL e a chave do projeto) e `utils` (datas, formatação, DOM e mensagens de erro).

As dependências seguem uma única direção, sem ciclos.

**Decisões importantes:**
- **regras críticas também no banco:** a chave pública (*publishable*) fica no navegador, então qualquer usuário logado poderia chamar a API sem passar pela interface. Os limites 4 + 2, as 60 vagas, o período aberto e as permissões de cada papel são garantidos por triggers e políticas RLS; o JavaScript repete as regras para mostrar mensagens claras;
- **operações sensíveis como funções do banco:** a notificação de cobrança é montada a partir das matrículas reais (`confirmar_inscricao()`), e o encerramento do período roda numa única transação (`encerrar_periodo()`);
- **sem classes no código:** cada classe do diagrama é uma tabela mais um módulo de regras, e a tabela [método → código](./docs/diagrama-de-classes.md#onde-cada-método-fica-no-código) liga cada método à função exata.

**Limitações conhecidas:**
- o sistema de cobranças é simulado pela tabela `notificacoes_cobranca`;
- não há deploy: o front-end roda localmente;
- o encerramento de um período não pode ser desfeito pela tela;
- o projeto depende de CDN e da conexão com o Supabase.

### Diagramas

| Diagrama | Arquivo |
| :--- | :--- |
| Casos de uso | [docs/casos-de-uso.md](./docs/casos-de-uso.md) |
| Histórias de usuário | [docs/historias-de-usuario.md](./docs/historias-de-usuario.md) |
| Classes, mapeamento para o código e ciclos de vida | [docs/diagrama-de-classes.md](./docs/diagrama-de-classes.md) |
| Sequência (matrícula, encerramento e acesso) | [docs/diagrama-de-sequencia.md](./docs/diagrama-de-sequencia.md) |
| Modelo de dados (tabelas, triggers e permissões) | [docs/modelo-de-dados.md](./docs/modelo-de-dados.md) |
| Pacotes (visão lógica) | [docs/diagrama-de-pacotes.md](./docs/diagrama-de-pacotes.md) |
| Componentes | [docs/diagrama-de-componentes.md](./docs/diagrama-de-componentes.md) |

**Visão geral dos componentes:**

```mermaid
flowchart LR
    SRV[Servidor estático<br/>npx serve .<br/>entrega public/ e assets/]
    SRV -->|páginas, CSS e JS| UI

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

**Ciclo de vida da matrícula:**

```mermaid
stateDiagram-v2
    [*] --> ATIVA : matricular()<br/>[período aberto, vaga, limite 4+2]
    ATIVA --> CANCELADA : cancelar() [período aberto]
    ATIVA --> EFETIVADA : encerramento [oferta ATIVA]
    ATIVA --> NAO_EFETIVADA : encerramento [oferta CANCELADA]
    CANCELADA --> [*]
    EFETIVADA --> [*]
    NAO_EFETIVADA --> [*]
```

### Versões dos modelos UML

O enunciado pede que o repositório guarde **todas as versões produzidas dos modelos**. A pasta [`docs/`](./docs) tem a versão atual, e as anteriores ficam em [`docs/versoes/`](./docs/versoes), com os mesmos nomes de arquivo. Cada versão também tem uma tag no Git (`modelos-v1` … `modelos-v4`).

| Versão | Etapa do enunciado | Pasta |
|--------|--------------------|-------|
| v1 | Modelo de Análise | [docs/versoes/v1](./docs/versoes/v1) |
| v2 | Projeto Estrutural | [docs/versoes/v2](./docs/versoes/v2) |
| v3 | Implementação do protótipo e correção dos diagramas | [docs/versoes/v3](./docs/versoes/v3) |
| **v4** (atual) | Reorganização do repositório para a entrega | [docs](./docs) |

<details>
<summary><b>O que mudou em cada versão</b></summary>

**v1 → v2 (Projeto Estrutural)**
- **Classes:** novos métodos que surgiram nos stubs (`Usuario.paginaInicial`, `validarCadastro`, `Curso/Disciplina/Semestre.validar`, `Oferta.vagasRestantes`, `Matricula.estaAtiva`, `NotificacaoCobranca.resumir`) e a tabela **método → código**.
- **Sequência:** a notificação de cobrança passou a ser criada pelo banco (D07); entrou o diagrama do encerramento (D08).
- **Dados:** constraints, triggers, funções (incluindo `inscritos_por_oferta`, D09) e permissões documentados.
- **Pacotes e componentes:** "chave anon" virou "chave publishable" (D06); setas conferidas contra os imports; a CDN entrou como componente.

**v2 → v3 (implementação)**
- **Histórias:** novos critérios na HU03 (correção de nome, D13; troca de papel com vínculos, D14) e nas HU08, HU11, HU12 e HU13; todos os critérios marcados como cumpridos.
- **Classes:** `Secretaria.corrigirNome/validarNome`, `Semestre.encerramentoAntecipado` e `NotificacaoCobranca.estaDesatualizada`.
- **Sequência:** novo diagrama do acesso a uma página protegida (D11).
- **Dados:** regra de troca de papel no trigger `validar_perfil` e a seção Migrações (D15).
- **Pacotes:** entraram `auth → models` e `controllers → utils` (esta faltava desde a v2); saíram `services → utils` e `auth → utils`, que só existiam por causa dos stubs.

**v3 → v4 (reorganização para a entrega)**
- **Organização:** um arquivo por modelo em `docs/`, no padrão do Laboratório 02; as versões anteriores foram redistribuídas nos mesmos nomes de arquivo, sem mudança de conteúdo. As imagens PNG dos diagramas saíram, porque o GitHub renderiza o Mermaid.
- **Pacotes:** saiu o pacote `config` (a URL e a chave ficam em `api/supabase-client.js`); `auth` virou um módulo só (`auth.js`); as páginas foram para `public/`; os arquivos seguem os nomes `*-controller.js` e `*-service.js`.
- **Componentes:** entrou o servidor estático, que entrega `public/` e `assets/`.
- **Classes:** nomes dos módulos atualizados e **um erro corrigido**: a tabela de arquivos citava um `models/professor.js` que nunca existiu (desde a v2). Os métodos do Professor são leituras e ficam nos services.
- **Conferência:** as 88 referências das tabelas de classes existem no código e no `schema.sql`, e as 11 setas de pacotes são idênticas às dependências reais entre os módulos.

</details>

### Decisões de projeto

As decisões citadas nos diagramas (D01 a D21) estão registradas aqui.

<details>
<summary><b>Ver as decisões</b></summary>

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
| D11 | Guarda de páginas | Cada página interna começa oculta e só aparece depois que `auth.exigirPapel()` confirma login, aprovação e papel. Sem login → login; pendente ou recusado → aguardando; outro papel → página do próprio papel. |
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

</details>

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Node.js:** versão LTS (v18 ou superior), para rodar o servidor local (`npx serve`) e os testes (`npm test`)
* **Git:** para clonar o repositório
* **Conta gratuita no [Supabase](https://supabase.com/)**, com um projeto criado (somente se for usar um banco próprio)
* **Navegador** atualizado; os módulos JavaScript não funcionam abrindo o HTML direto pelo arquivo
* **Docker:** não é necessário neste projeto

---

### 🔑 Variáveis de Ambiente

Este projeto **não usa arquivos `.env`**, porque não tem etapa de build. A configuração fica em `assets/js/api/supabase-client.js`, que já aponta para o projeto Supabase deste repositório:

| Constante | Descrição | Onde encontrar |
| :--- | :--- | :--- |
| `SUPABASE_URL` | URL do projeto (`https://xxxx.supabase.co`) | Botão **Connect** no topo do projeto, ou **Settings → API Keys** |
| `SUPABASE_PUBLISHABLE_KEY` | Chave pública (`sb_publishable_...`) | Botão **Connect** no topo do projeto, ou **Settings → API Keys** |

> [!WARNING]
> A chave *publishable* é pública por definição e pode ficar no front-end, porque a segurança está nas políticas RLS. **Nunca** coloque no código a chave *secret* (`sb_secret_...`) nem a antiga `service_role`: elas ignoram todas as políticas.

---

### 📦 Instalação de Dependências

1. **Clone o repositório:**

```bash
git clone https://github.com/gabrielcarvalhosoa/sistema-matriculas.git
cd sistema-matriculas
```

2. **Dependências:** nenhuma para instalar. Bootstrap, Bootstrap Icons e `supabase-js` são carregados por CDN, e o `serve` roda via `npx`.

---

### 💾 Inicialização do Banco de Dados (Supabase)

O repositório já aponta para um banco pronto. Para criar um banco próprio:

1. **Crie o projeto** em [supabase.com](https://supabase.com/), plano Free. Em *Data access*, deixe **Enable Data API** e **Enable RLS on new tables automatically** marcados. A permissão das tabelas é dada pelo próprio `schema.sql`.
2. **Desligue a confirmação de e-mail:** *Authentication → Sign In / Providers → Email → Confirm email* desligado → *Save*. No plano Free o Supabase envia poucos e-mails por hora.
3. **Crie as tabelas:** em *SQL Editor → New query*, cole todo o [`supabase/schema.sql`](./supabase/schema.sql) e clique em **Run**. Ele cria:

| Item | Conteúdo |
| :--- | :--- |
| Tabelas | `perfis`, `cursos`, `disciplinas`, `semestres`, `ofertas`, `matriculas` e `notificacoes_cobranca` |
| Regras | Triggers das regras RN01 a RN10 e as funções `encerrar_periodo`, `confirmar_inscricao` e `inscritos_por_oferta` |
| Permissões | `GRANT` e políticas RLS de cada papel |
| Dados de exemplo | 2 cursos, 16 disciplinas e o semestre 2027/1 em planejamento |

4. **Troque a URL e a chave** em `assets/js/api/supabase-client.js` pelos valores do seu projeto.
5. **Crie sua conta** pela tela *Solicitar cadastro* e torne-a a primeira secretaria, numa nova query do SQL Editor:

```sql
update public.perfis
   set papel = 'secretaria', status = 'aprovado'
 where email = 'seu-email@exemplo.com';
```

> [!IMPORTANT]
> **Banco já instalado?** Não rode o `schema.sql` de novo, porque ele **apaga todos os dados** do sistema. Rode, em ordem, os arquivos de [`supabase/migracoes/`](./supabase/migracoes) que ainda não aplicou; eles alteram o banco sem apagar dados.
>
> | Migração | O que faz |
> | :--- | :--- |
> | `001_papel_com_vinculos.sql` | Impede trocar o papel de um professor que leciona ou de um aluno com matrículas |

---

### ⚡ Como Executar a Aplicação

Na raiz do projeto:

```bash
npx serve .
```

🎨 *Abra o endereço mostrado no terminal (normalmente **http://localhost:3000**): a raiz redireciona para `public/index.html`, a tela de login.*

> [!IMPORTANT]
> Use `npx serve`, não `npm serve`. O `serve.json` precisa ficar na raiz: ele redireciona a raiz para `public/index.html` (sem ele, o endereço mostra só a lista de pastas) e mantém os endereços com `.html`. Se mudar o `serve.json`, pare o `serve` (Ctrl+C) e rode de novo.

#### Contas de demonstração

Contas do banco deste repositório, usadas na apresentação. As senhas não são publicadas; para testar com um banco próprio, crie as contas pela tela de cadastro e aprove-as como secretaria.

| Perfil | E-mail |
| :--- | :--- |
| Secretaria | secretaria@email.com |
| Professor | paulo.lima@email.com |
| Alunos (Engenharia de Software) | ana.souza@email.com, bruno.souza@email.com, helena.souza@email.com |

---

## 🚀 Deploy

Este projeto **não tem deploy** (decisão D05): o front-end roda localmente e o banco e a autenticação ficam na nuvem do Supabase.

Como é um site estático sem build, uma publicação futura não exigiria mudanças no código: bastaria enviar a pasta para um serviço como GitHub Pages, Vercel ou Netlify, com a raiz redirecionando para `public/index.html` e o `supabase-client.js` apontando para o mesmo projeto Supabase.

---

## 📂 Estrutura de Pastas

```
.
├── .gitignore                         # 🧹 Ignora node_modules, .env e arquivos do sistema.
├── LICENSE                            # 📄 Licença MIT.
├── README.md                          # 📘 Documentação principal do projeto.
├── package.json                       # 📦 Scripts `npm start` e `npm test`; "type": "module" para os testes em ES Modules.
├── serve.json                         # ⚙️ Servidor estático: raiz → public/index.html e endereços com .html.
│
├── /public                            # 📄 Telas HTML
│   ├── index.html                     # 🔐 Login (HU02).
│   ├── cadastro.html                  # 📝 Solicitação de cadastro (HU01).
│   ├── aguardando.html                # ⏳ Aviso para contas pendentes ou recusadas.
│   ├── aluno.html                     # 🎒 Matrícula, cancelamento, confirmação e histórico (HU09–HU12).
│   ├── professor.html                 # 👩‍🏫 Turmas e alunos do professor (HU13).
│   ├── secretaria-usuarios.html       # 🗂️ Aprovação e edição de usuários (HU03).
│   ├── secretaria-cursos.html         # 🗂️ Cursos (HU04).
│   ├── secretaria-disciplinas.html    # 🗂️ Disciplinas (HU05).
│   ├── secretaria-semestres.html      # 🗂️ Semestres, currículo, abertura e encerramento (HU06–HU08).
│   └── secretaria-cobrancas.html      # 🗂️ Notificações de cobrança (HU14).
│
├── /assets                            # 🖼️ Recursos do front-end
│   ├── /css/theme.css                 # 🎨 Tema azul-marinho sobre as variáveis do Bootstrap.
│   ├── /img                           # 🖼️ Logo (SVG e PNG).
│   └── /js                            # ⚙️ Código JavaScript (ES Modules)
│       ├── /controllers               # 🎮 Um por página, mais pagina-protegida.js (guarda + navbar).
│       ├── /components                # 🧱 Navbar, alerta, tabela e modal de confirmação.
│       ├── /models                    # 🧬 Regras das classes do diagrama (funções puras) e enums.
│       ├── /services                  # ⚙️ Consultas e gravações, uma por tabela do Supabase.
│       ├── /auth                      # 🛡️ Cadastro, login, logout e bloqueio de páginas por papel.
│       ├── /api                       # 🔌 Cliente supabase-js, com a URL e a chave publishable.
│       └── /utils                     # 🔤 Datas, formatação, DOM e mensagens de erro.
│
├── /supabase                          # 💾 Banco de dados
│   ├── schema.sql                     # 📜 Tabelas, triggers, funções, permissões, RLS e dados de exemplo.
│   └── /migracoes                     # 🔁 Alterações no banco já instalado, sem apagar dados.
│
├── /tests                             # 🧪 Testes automatizados
│   ├── /models                        # ✅ Regras do front-end (node --test).
│   └── /supabase                      # ✅ Banco num PostgreSQL local que imita o Supabase.
│
└── /docs                              # 📚 Modelagem UML (versão atual) e capturas de tela
    ├── *.md                           # 📐 Casos de uso, histórias, classes, sequência, dados, pacotes e componentes.
    ├── /img/telas                     # 🖼️ Capturas usadas neste README.
    └── /versoes                       # 🗂️ Versões anteriores dos modelos (v1, v2 e v3).
```

---

## 🎥 Demonstração

### 🌐 Aplicação Web

Para melhor visualização, as telas principais estão organizadas lado a lado.

| Tela | Captura de Tela |
| :---: | :---: |
| **Login** | **Usuários (secretaria)** |
| <img src="./docs/img/telas/login.png" alt="Tela de login" width="420px"> | <img src="./docs/img/telas/secretaria-usuarios.png" alt="Tela de usuários da secretaria" width="420px"> |
| **Semestres e currículo** | **Prévia do encerramento** |
| <img src="./docs/img/telas/secretaria-semestres.png" alt="Tela de semestres e currículo" width="420px"> | <img src="./docs/img/telas/secretaria-encerramento.png" alt="Prévia do encerramento do período" width="420px"> |
| **Matrícula do aluno** | **Histórico do aluno** |
| <img src="./docs/img/telas/aluno-matricula.png" alt="Tela de matrícula do aluno" width="420px"> | <img src="./docs/img/telas/aluno-historico.png" alt="Histórico do aluno em semestre encerrado" width="420px"> |
| **Minhas turmas (professor)** | **Notificações de cobrança** |
| <img src="./docs/img/telas/professor-turmas.png" alt="Tela de turmas do professor" width="420px"> | <img src="./docs/img/telas/secretaria-cobrancas.png" alt="Tela de notificações de cobrança" width="420px"> |

### 💻 Exemplo de Saída no Terminal (testes)

O projeto não tem back-end próprio (a API é a do Supabase), então os exemplos de terminal são as execuções dos testes.

#### 1. Testes das regras do front-end

```bash
npm test
```

**Saída esperada:**
```text
✔ contarPorTipo: conta só as matrículas ativas, por tipo (HU12)
✔ podeMatricular: caso válido (HU09)
✔ podeMatricular: limite de 4 obrigatórias e 2 optativas (RN01)
✔ podeMatricular: fora do período (RN02)
✔ podeMatricular: turma lotada com 60 inscritos (RN03)
✔ podeMatricular: disciplina de outro curso (RN05)
✔ podeMatricular: matrícula duplicada (RN06), mas pode refazer após cancelar
✔ podeCancelar: só ativa e dentro do período (HU10)
✔ podeConfirmarInscricao: precisa de matrícula ativa e período aberto (HU11, RN07)
✔ Oferta: vagas e capacidade (RN03)
✔ Matricula: ciclo de vida do diagrama de estados
✔ NotificacaoCobranca: resumo e detecção de confirmação desatualizada (HU11, HU14)
✔ avaliarEncerramento: 3 ou mais inscritos ativam a turma, menos de 3 cancelam (RN04)
✔ podeEncerrar: só com matrículas abertas (HU08)
✔ encerramentoAntecipado: avisa quando o período ainda não terminou
✔ validarAprovacao: aluno precisa de nome, curso e RA (HU03)
✔ validarAprovacao: professor não precisa de curso nem RA (HU03)
✔ validarAprovacao: pela tela só se aprova aluno ou professor (D04)
✔ validarNome: correção de nome pela secretaria (HU03)
✔ validarCurso: nome e créditos inteiros positivos (HU04)
✔ validarDisciplina: código, nome, tipo e curso (HU05)
✔ validarSemestre: formato do identificador e período (HU06)
✔ podeAbrir: em planejamento e com ofertas (HU07)
✔ estaComMatriculasAbertas: status e data dentro do período (RN02)
✔ estaAprovado: só aprovado e com papel (RN08)
✔ paginaInicial: cada papel vai para sua página (HU02)
✔ paginaInicial: pendente ou recusado vai para aguardando (HU02)
✔ validarCadastro: dados corretos passam (HU01)
✔ validarCadastro: recusa cada campo inválido com mensagem (HU01)
✔ validarCadastro: ignora espaços nas pontas do nome e do e-mail
ℹ tests 30
ℹ suites 0
ℹ pass 30
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 199
```

#### 2. Testes do banco de dados (PostgreSQL local)

```bash
python3 tests/supabase/testar_schema.py
```

**Saída esperada (trecho):**
```text
1. Instalação
  ✅ schema.sql roda do zero
  ✅ schema.sql roda pela segunda vez
  ✅ dados de exemplo: 2 cursos, 16 disciplinas, 1 semestre

2. Cadastro e aprovação (HU01, HU03, D02, D04)
  ✅ cadastro cria perfil pendente automaticamente
  ✅ comando da primeira secretaria funciona no SQL Editor
  ✅ pendente vê o próprio perfil
  ✅ pendente NÃO vê cursos (RN08)
  ✅ usuário não pode se autopromover (0 linhas)
  ✅ ...e o perfil continua pendente
  ✅ visitante (anon) não lê nada  → permission denied for table cursos
  ✅ secretaria aprova professor
  ✅ aluno aprovado sem curso/RA é recusado  → new row for relation "perfis" violates check constraint "aluno_aprovado_tem_curso_e_ra"
  ✅ secretaria aprova 5 alunos
  ...
9. Encerramento (HU08, RN04)
  ✅ secretaria encerra: oferta 1 (3 alunos) fica ativa
  ✅ oferta 2 (2 alunos) foi cancelada
  ✅ semestre encerrado

Resultado: 67/67 testes passaram
```

---

## 🧪 Testes

### Testes automatizados

| Arquivo | O que testa | Testes |
| :--- | :--- | :---: |
| [`tests/models/usuario.test.js`](./tests/models/usuario.test.js) | Aprovação (RN08), página inicial por papel (HU02) e validação do cadastro (HU01) | 6 |
| [`tests/models/secretaria.test.js`](./tests/models/secretaria.test.js) | Aprovação com nome, curso e RA (HU03), cursos (HU04), disciplinas (HU05), semestre e abertura do período (HU06, HU07, RN02) | 9 |
| [`tests/models/aluno.test.js`](./tests/models/aluno.test.js) | Limites 4 + 2 (RN01), período (RN02), vagas (RN03), curso (RN05), duplicada (RN06), cancelamento (HU10), confirmação (HU11, RN07), ciclo de vida da matrícula e cobrança | 12 |
| [`tests/models/encerramento.test.js`](./tests/models/encerramento.test.js) | Mínimo de 3 alunos (RN04), quando é possível encerrar e aviso de encerramento antecipado (HU08) | 3 |
| [`tests/supabase/testar_schema.py`](./tests/supabase/testar_schema.py) | O `schema.sql` num PostgreSQL local que imita o Supabase: cada papel tentando cada ação (cadastro, aprovação, currículo, limites, 60 vagas, RLS, cobrança, troca de papel e encerramento) | 67 |

As regras do front-end rodam com `npm test`, sem instalar nada. O teste do banco é opcional: exige PostgreSQL 15+ e Python 3, e deve rodar **só num banco local de testes**, nunca no Supabase. Antes, crie os papéis e o esquema `auth` simulados com `psql -f tests/supabase/simulacao-supabase.sql`; se o seu PostgreSQL não usar o socket `/tmp/pgrun`, ajuste a lista `PSQL` no início do script.

Durante o desenvolvimento, cada fase também foi testada num navegador automatizado contra um Supabase simulado, e os fluxos principais foram conferidos no Supabase real.

### Teste ponta a ponta (manual)

Validação seguindo as histórias de usuário em [`docs/historias-de-usuario.md`](./docs/historias-de-usuario.md):

- [x] Cadastro cria a conta pendente; e-mail inválido, senhas diferentes e e-mail repetido são recusados (HU01)
- [x] Login leva cada papel à sua página; pendente, sem login ou papel errado são redirecionados (HU02)
- [x] Secretaria aprova aluno (curso e RA obrigatórios) e professor, recusa, reaprova e corrige nomes (HU03)
- [x] Cursos e disciplinas: criação, edição, filtros, duplicados recusados e exclusão bloqueada por vínculo (HU04, HU05)
- [x] Semestre: criação com validação, currículo com professor, abertura só com disciplinas e currículo travado depois (HU06, HU07)
- [x] Aluno vê só as disciplinas do curso, com vagas; a 5ª obrigatória e a 3ª optativa ficam bloqueadas (HU09)
- [x] Cancelamento libera a vaga; confirmação gera a cobrança e avisa quando fica desatualizada (HU10, HU11)
- [x] Histórico mostra matrículas efetivadas e não efetivadas em semestres encerrados (HU12)
- [x] Professor vê só as suas turmas, com a lista de alunos e os avisos de turma cancelada (HU13)
- [x] Encerramento: prévia, aviso de antecipação, turmas com 3 ou mais ativadas e as demais canceladas (HU08)
- [x] Secretaria consulta as notificações de cobrança e filtra por semestre (HU14)

---

## 🔗 Documentações utilizadas

* 📖 **Interface:** [Bootstrap 5 – Documentação](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
* 📖 **Banco de dados e autenticação:** [Supabase – Documentação](https://supabase.com/docs)
* 📖 **Biblioteca JavaScript:** [Referência do supabase-js](https://supabase.com/docs/reference/javascript/introduction)
* 📖 **Segurança:** [Row Level Security no Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)
* 📖 **Chaves de API:** [API Keys do Supabase](https://supabase.com/docs/guides/api/api-keys)
* 📖 **Testes:** [Executor de testes do Node.js](https://nodejs.org/api/test.html)
* 📖 **Diagramas:** [Mermaid](https://mermaid.js.org/intro/)
* 📖 **Guia de Estilo:** [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
* 📖 **Documentação Interna:** [Modelagem UML](./docs)

---

## 👥 Autores

| 👤 Nome | 🖼️ Foto | :octocat: GitHub | 💼 LinkedIn | 📤 Gmail |
|---------|----------|-----------------|-------------|-----------|
| Gabriel Carvalho Soares | <div align="center"><img src="https://github.com/gabrielcarvalhosoa.png" width="70px" height="70px"></div> | <div align="center"><a href="https://github.com/gabrielcarvalhosoa"><img src="https://joaopauloaramuni.github.io/image/github6.png" width="50px" height="50px"></a></div> | <div align="center"><a href="https://www.linkedin.com/in/gabrielcarvalhosoa/"><img src="https://joaopauloaramuni.github.io/image/linkedin2.png" width="50px" height="50px"></a></div> | <div align="center"><a href="mailto:gabrielcarvalhosoa@gmail.com"><img src="https://joaopauloaramuni.github.io/image/gmail3.png" width="50px" height="50px"></a></div> |

---

## 🤝 Contribuição

1. Faça um `fork` do projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`).
3. Faça o commit das mudanças (`git commit -m 'feat: adiciona nova funcionalidade X'`), seguindo o padrão [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
4. Faça o `push` para a branch (`git push origin feature/minha-feature`).
5. Abra um **Pull Request (PR)**.

> [!IMPORTANT]
> **Mudou um modelo UML?** Antes de editar `docs/`, copie os arquivos atuais para `docs/versoes/vN/` (a versão que está sendo substituída), registre a mudança em [Versões dos modelos UML](#versões-dos-modelos-uml) e crie a tag `modelos-vN+1`. Mudanças no banco já instalado vão para `supabase/migracoes/`.

---

## 🙏 Agradecimentos

* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) - Pelo enunciado, pelo template de documentação e pelos ensinamentos em **Desenvolvimento de Interfaces Web**.
* [**PUC Minas**](https://www.pucminas.br/) - Pelo apoio institucional e pela estrutura acadêmica.

---

## 📄 Licença

Este projeto é distribuído sob a **Licença MIT**. Veja o arquivo [LICENSE](./LICENSE).

---
