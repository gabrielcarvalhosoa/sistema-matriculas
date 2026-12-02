<!-- README baseado no template do Prof. Dr. João Paulo Aramuni (template_README.md) -->

---

# 🎓 Sistema de Matrículas 👨‍💻

> [!NOTE]
> Sistema web que informatiza as matrículas de uma universidade: a secretaria monta o currículo do semestre, os alunos se matriculam sozinhos dentro do período, com as regras aplicadas automaticamente, os professores consultam suas turmas e o sistema de cobranças é notificado a cada inscrição.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este repositório contém o <b>Laboratório 03</b> da disciplina <b>Desenvolvimento de Interfaces Web (DIW)</b> da PUC Minas. O sistema permite que a <i>secretaria</i> mantenha cursos, disciplinas e usuários e gere o currículo de cada semestre; que os <i>alunos</i> se matriculem em até <b>4 disciplinas obrigatórias e 2 optativas</b> durante o período de matrículas; e que os <i>professores</i> consultem os alunos de cada disciplina. Uma disciplina só é ativada com pelo menos <b>3</b> inscritos e aceita no máximo <b>60</b>. O projeto usa <i>HTML5</i>, <i>CSS3</i>, <i>JavaScript</i> e <i>Bootstrap 5</i>, com <b>Supabase</b> (PostgreSQL + Supabase Auth) como banco de dados e autenticação, e mantém <b>todas as versões dos modelos UML</b> no próprio repositório.
      </div>
    </td>
    <td>
      <div>
        <img src="./assets/img/logo.png" alt="Logo do Sistema de Matrículas" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

![Versão](https://img.shields.io/badge/Versão-v1.0.0-1f3a5f?style=for-the-badge)
![Modelos UML](https://img.shields.io/badge/Modelos_UML-v3-1f3a5f?style=for-the-badge&logo=mermaid&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-1f3a5f?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1f3a5f?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-1f3a5f?style=for-the-badge&logo=javascript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-1f3a5f?style=for-the-badge&logo=bootstrap&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_+_Auth-1f3a5f?style=for-the-badge&logo=supabase&logoColor=white)
[![Licença](https://img.shields.io/github/license/gabrielcarvalhosoa/sistema-matriculas?style=for-the-badge&color=1f3a5f&logo=opensourceinitiative)](#-licença)

| Etapa do enunciado | Situação |
|--------------------|----------|
| Modelo de Análise (casos de uso + histórias de usuário) | ✅ Concluída (modelos v1) |
| Projeto Estrutural (classes + estrutura do projeto com stubs) | ✅ Concluída (modelos v2, banco de dados e estrutura com stubs) |
| Implementação do protótipo | ✅ Todas as histórias (HU01–HU14) implementadas e testadas |
| Correção dos diagramas | ✅ Modelos v3 conferidos contra o código (novas correções viram v4) |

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
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 💻 **Execução:** apenas local, sem versão publicada (ver [Como Executar a Aplicação](#-como-executar-a-aplicação))
  > 💻 **Descrição:** o projeto roda no computador com `npx serve`, conectado a um projeto gratuito do Supabase.
* 📖 **Documentação:** [Modelos UML e decisões do projeto](./docs/README.md)
  > 📚 **Descrição:** todas as versões dos diagramas (casos de uso, classes, estados, sequência, dados, pacotes e componentes), as regras de negócio e o histórico de mudanças.
* 🎤 **Apresentação:** [Roteiro da apresentação](./docs/apresentacao.md) e [roteiro de testes](./docs/roteiro-de-testes.md)
  > 🎤 **Descrição:** comparação entre modelo e código, evolução das versões, demonstração ao vivo e teste de cada história de usuário.

---

## 📝 Sobre o Projeto

- **Por que ele existe:** a universidade fazia as matrículas sem um sistema e quer informatizar o processo, da montagem do currículo até a cobrança.
- **Qual problema ele resolve:** a secretaria passa a controlar cursos, disciplinas, professores, alunos e currículos em um só lugar; o aluno se matricula sozinho e o sistema aplica as regras (4 obrigatórias + 2 optativas, 60 vagas, mínimo de 3 alunos); o professor sabe quem está nas suas turmas; o sistema de cobranças recebe as disciplinas de cada aluno assim que ele confirma a inscrição.
- **Qual o contexto:** projeto acadêmico do Laboratório 03 da disciplina DIW (PUC Minas), com dados fictícios.
- **Onde ele pode ser utilizado:** em qualquer instituição de ensino com matrículas por semestre, mínimo e máximo de alunos por turma e cobrança por disciplina.

O que torna o projeto interessante é o **alinhamento entre modelo e código**: cada classe do diagrama corresponde a uma tabela no Supabase e a um módulo de regras em JavaScript, e cada mudança feita durante o desenvolvimento gera uma nova versão dos modelos. As regras de negócio e as decisões estão em [docs/decisoes.md](./docs/decisoes.md).

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação com Supabase Auth:** cadastro, login e logout. Novas contas ficam pendentes até a secretaria aprovar e definir o papel.
- 🗂️ **Gerenciamento de CRUD:** cursos (nome e créditos), disciplinas (obrigatórias ou optativas) e usuários (aprovação, papel, curso, RA e correção de nome).
- 📅 **Currículo e período de matrículas:** criação do semestre, escolha das disciplinas oferecidas e dos professores, abertura e encerramento do período.
- 📝 **Matrícula do aluno:** até 4 obrigatórias e 2 optativas, com controle de vagas (máximo de 60) e cancelamento dentro do período.
- ✅ **Encerramento do período:** prévia mostrando quais turmas serão ativadas (3 ou mais inscritos) ou canceladas, aviso de encerramento antecipado e execução numa única transação do banco.
- 👩‍🏫 **Consulta do professor:** cada turma com o total, a situação e a lista de alunos (nome, RA e e-mail), por semestre, com aviso das turmas que serão canceladas por falta de alunos.
- 📨 **Sistema de Notificações:** notificação ao sistema de cobranças quando o aluno confirma a inscrição, com aviso quando a confirmação fica desatualizada e tela de consulta para a secretaria.
- 🗓️ **Histórico do aluno:** matrículas e status das turmas de semestres anteriores.

---

## 📖 Histórias de Usuário

Formato: **Como** [ator], **quero** [ação], **para** [benefício]. Todos os critérios foram implementados e conferidos (ver o [roteiro de testes](./docs/roteiro-de-testes.md)). Os casos de uso correspondentes estão em [docs/modelos/v3/01-casos-de-uso.md](./docs/modelos/v3/01-casos-de-uso.md).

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

As seguintes ferramentas e bibliotecas são usadas na construção deste projeto. Bootstrap e supabase-js são carregados por CDN, então não há etapa de build.

### 💻 Front-end

* **Linguagem:** HTML5, CSS3 e JavaScript ES6+ (ES Modules)
* **Estilização:** Bootstrap 5.3.3 e Bootstrap Icons 1.11.3 (via CDN jsDelivr)
* **Gerenciamento de Estado:** sessão do Supabase Auth + módulos JavaScript
* **Build Tool:** nenhuma (arquivos servidos diretamente)

### 🖥️ Back-end

* **Plataforma:** Supabase (Backend as a Service)
* **Banco de Dados:** PostgreSQL, com regras críticas em triggers e funções
* **Acesso aos dados:** biblioteca oficial `supabase-js` v2 (via CDN), sobre a API REST gerada pelo Supabase
* **Autenticação e Autorização:** Supabase Auth (e-mail e senha, JWT) + políticas RLS (Row Level Security)

### ⚙️ Infraestrutura & DevOps

* **Cloud:** Supabase (banco e autenticação). O front-end roda localmente, sem hospedagem
* **Servidor local:** `npx serve`
* **Versionamento:** Git e GitHub, com tags para cada versão dos modelos UML
* **Modelagem:** diagramas UML em Mermaid, exibidos direto pelo GitHub

---

## 🏗 Arquitetura

**Visão geral:** aplicação web estática (HTML, CSS e JS) que se comunica direto com o Supabase. Não há servidor próprio: o Supabase fornece o banco, a API REST e a autenticação.

**Principais componentes (pacotes em `assets/js/`):**

| Pacote | Papel |
|--------|-------|
| `controllers` | Uma por página; liga a interface aos dados |
| `components` | Partes reutilizáveis da interface (navbar, tabelas, modais, alertas) |
| `models` | Regras de negócio de cada classe do diagrama, como funções puras |
| `services` | Consultas e gravações no Supabase, uma por tabela (padrão *Service Layer*) |
| `auth` | Sessão, login e bloqueio de páginas por papel |
| `api` | Cliente único do `supabase-js` |
| `utils` | Funções genéricas (datas, formatação, DOM) |

**Fluxo de dados:** página → controller → model (valida a regra e explica o erro) → service → supabase-js → PostgreSQL (trigger e RLS validam de novo) → resposta → controller atualiza a tela.

**Decisões arquiteturais importantes:**
- **Regras críticas também no banco.** A chave pública (`anon`) do Supabase fica visível no navegador, então qualquer usuário logado poderia chamar a API sem passar pela interface. O limite de 4 + 2, as 60 vagas, o período aberto e as permissões de cada papel são garantidos por triggers e políticas RLS. O JavaScript repete as regras para mostrar mensagens claras.
- **Sem classes no código.** Cada classe do diagrama é um registro em uma tabela mais um módulo de regras. O mapeamento está no [diagrama de classes](./docs/modelos/v3/03-diagrama-de-classes.md#onde-cada-classe-fica-no-código).
- **Sem dependências circulares** entre pacotes.

**Trade-offs:** sem etapa de build, o projeto é simples de rodar, mas depende de CDN e da conexão com o Supabase. O sistema de cobranças é simulado por uma tabela.

### Diagramas

Diagramas da versão atual (**v3**), conferidos contra o código final, organizados lado a lado. Clique para ampliar.

| Casos de Uso | Diagrama de Classes |
| :---: | :---: |
| <a href="./docs/modelos/v3/img/casos-de-uso.png"><img src="./docs/modelos/v3/img/casos-de-uso.png" alt="Diagrama de casos de uso" width="400px"></a> | <a href="./docs/modelos/v3/img/classes.png"><img src="./docs/modelos/v3/img/classes.png" alt="Diagrama de classes" width="400px"></a> |
| **Modelo de Dados (Entidades)** | **Sequência da Matrícula** |
| <a href="./docs/modelos/v3/img/modelo-de-dados.png"><img src="./docs/modelos/v3/img/modelo-de-dados.png" alt="Modelo de dados" width="400px"></a> | <a href="./docs/modelos/v3/img/sequencia-matricula.png"><img src="./docs/modelos/v3/img/sequencia-matricula.png" alt="Diagrama de sequência da matrícula" width="400px"></a> |
| **Pacotes** | **Componentes** |
| <a href="./docs/modelos/v3/img/pacotes.png"><img src="./docs/modelos/v3/img/pacotes.png" alt="Diagrama de pacotes" width="400px"></a> | <a href="./docs/modelos/v3/img/componentes.png"><img src="./docs/modelos/v3/img/componentes.png" alt="Diagrama de componentes" width="400px"></a> |
| **Estados da Oferta** | **Estados da Matrícula** |
| <a href="./docs/modelos/v3/img/estados-oferta.png"><img src="./docs/modelos/v3/img/estados-oferta.png" alt="Estados da oferta" width="400px"></a> | <a href="./docs/modelos/v3/img/estados-matricula.png"><img src="./docs/modelos/v3/img/estados-matricula.png" alt="Estados da matrícula" width="400px"></a> |
| **Sequência do Encerramento** | **Sequência do Acesso (guarda de páginas)** |
| <a href="./docs/modelos/v3/img/sequencia-encerramento.png"><img src="./docs/modelos/v3/img/sequencia-encerramento.png" alt="Diagrama de sequência do encerramento" width="400px"></a> | <a href="./docs/modelos/v3/img/sequencia-acesso.png"><img src="./docs/modelos/v3/img/sequencia-acesso.png" alt="Diagrama de sequência do acesso a página protegida" width="400px"></a> |

### Versões dos modelos UML

O repositório guarda **todas as versões** dos modelos, uma pasta por versão em `docs/modelos/`. O que mudou em cada versão e como as versões são criadas está em [docs/README.md](./docs/README.md).

| Versão | Etapa | Pasta |
|--------|-------|-------|
| v1 | Modelo de Análise | [docs/modelos/v1](./docs/modelos/v1/README.md) |
| v2 | Projeto Estrutural | [docs/modelos/v2](./docs/modelos/v2/README.md) |
| **v3** (atual) | Implementação e correção dos diagramas | [docs/modelos/v3](./docs/modelos/v3/README.md) |

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Git**
* **Node.js:** versão LTS (v18 ou superior), apenas para rodar o servidor local com `npx serve`
* **Conta gratuita no [Supabase](https://supabase.com/)**, com um projeto criado
* **Navegador** atualizado (Chrome, Edge ou Firefox)

---

### 🔑 Variáveis de Ambiente

Como o projeto não tem etapa de build, não há arquivo `.env`. A configuração fica em `assets/js/config/config.js`, que já aponta para o projeto Supabase deste repositório. Para usar outro projeto, troque os dois valores:

| Variável | Descrição | Onde encontrar |
| :--- | :--- | :--- |
| `SUPABASE_URL` | URL do projeto (`https://xxxx.supabase.co`) | Botão **Connect** no topo do projeto, ou **Settings → API Keys** |
| `SUPABASE_PUBLISHABLE_KEY` | Chave pública (`sb_publishable_...`); em projetos antigos, a chave `anon` | Botão **Connect** no topo do projeto, ou **Settings → API Keys** |

> [!WARNING]
> A chave *publishable* é pública por definição e pode ficar no front-end, porque a segurança está nas políticas RLS. **Nunca** coloque a chave *secret* (`sb_secret_...`) nem a antiga `service_role` no código: elas ignoram todas as políticas.

---

### 📦 Instalação de Dependências

Não há dependências para instalar: Bootstrap e supabase-js vêm por CDN. Basta clonar o repositório:

```bash
git clone https://github.com/gabrielcarvalhosoa/sistema-matriculas.git
cd sistema-matriculas
```

---

### 💾 Inicialização do Banco de Dados (Supabase)

1. **Crie o projeto** em [supabase.com](https://supabase.com/), plano Free. Em *Data access*, deixe **Enable Data API** marcado e **Enable RLS on new tables automatically** marcado. A permissão das tabelas é dada pelo próprio `schema.sql`.
2. **Desligue a confirmação de e-mail:** *Authentication → Sign In / Providers → Email → Confirm email* desligado → *Save*. No plano Free o Supabase envia poucos e-mails por hora, e as contas de teste ficariam esperando confirmação.
3. **Crie as tabelas:** abra *SQL Editor → New query*, cole todo o conteúdo de [`supabase/schema.sql`](./supabase/schema.sql) e clique em **Run**. O arquivo cria:
   - as 7 tabelas do [modelo de dados](./docs/modelos/v3/05-modelo-de-dados.md);
   - os triggers que garantem as regras de negócio (RN01–RN10);
   - as permissões (`GRANT`) e as políticas RLS de cada papel;
   - os dados de exemplo: 2 cursos, 16 disciplinas e o semestre 2027/1, em planejamento.
4. **Crie sua conta** pela tela *Solicitar cadastro* do sistema (veja [Como Executar a Aplicação](#-como-executar-a-aplicação)). O perfil é criado automaticamente, como pendente, e você cai na tela "Cadastro em análise".
5. **Torne essa conta a primeira secretaria:** numa nova query do SQL Editor, rode o comando abaixo com o seu e-mail. Depois, na tela "Cadastro em análise", clique em **Verificar de novo**:

```sql
update public.perfis
   set papel = 'secretaria', status = 'aprovado'
 where email = 'seu-email@exemplo.com';
```

> [!IMPORTANT]
> **Já instalou o banco antes?** Não rode o `schema.sql` de novo: rode, em ordem, os arquivos de [`supabase/migracoes/`](./supabase/migracoes/) que você ainda não aplicou. Eles alteram o banco **sem apagar dados**.
>
> | Migração | O que faz |
> |----------|-----------|
> | `001_papel_com_vinculos.sql` | Impede trocar o papel de professor que leciona ou de aluno com matrículas |

> [!WARNING]
> Rodar o `schema.sql` de novo **apaga todos os dados do sistema** (cursos, matrículas etc.) e recria os dados de exemplo. As contas de login continuam, mas voltam a ficar pendentes, então repita o passo 5.

---

### ⚡ Como Executar a Aplicação

Na raiz do projeto:

```bash
npx serve .
```

🎨 *A aplicação estará disponível no endereço mostrado no terminal (normalmente **http://localhost:3000**).*

> [!IMPORTANT]
> Use `npx serve`, não `npm serve`. O arquivo `serve.json` desativa as *clean URLs* para não perder parâmetros como `?id=` na navegação.

---

## 🚀 Deploy

Este projeto **não tem deploy**: por decisão do escopo (ver [docs/decisoes.md](./docs/decisoes.md)), ele é executado apenas localmente, seguindo [Como Executar a Aplicação](#-como-executar-a-aplicação). O banco de dados e a autenticação, porém, ficam na nuvem do Supabase.

Por ser um site estático sem build, uma publicação futura não exigiria mudanças no código: bastaria enviar os arquivos para um serviço como GitHub Pages, com o `config.js` apontando para o mesmo projeto Supabase.

---

## 📂 Estrutura de Pastas

A pasta `assets/js/` espelha o [diagrama de pacotes](./docs/modelos/v3/06-pacotes-e-componentes.md).

```
.
├── .gitignore                         # 🧹 Ignora node_modules, .env e arquivos do sistema.
├── CONTRIBUTING.md                    # 🤝 Guia de contribuição e regra de versionamento dos modelos.
├── LICENSE                            # ⚖️ Licença MIT.
├── README.md                          # 📘 Documentação principal do projeto.
├── package.json                       # 📦 Metadados e scripts "npm start" (npx serve) e "npm test".
├── serve.json                         # ⚙️ Servidor local sem clean URLs (mantém ?id= nas URLs).
│
├── index.html                         # 🔐 Login (HU02).
├── cadastro.html                      # 📝 Solicitação de cadastro (HU01).
├── aguardando.html                    # ⏳ Aviso para contas pendentes ou recusadas.
├── aluno.html                         # 🎒 Matrícula, cancelamento e confirmação (HU09–HU12).
├── professor.html                     # 👩‍🏫 Turmas e alunos do professor (HU13).
├── secretaria-usuarios.html           # 🗂️ Aprovação de cadastros (HU03).
├── secretaria-cursos.html             # 🗂️ Cursos (HU04).
├── secretaria-disciplinas.html        # 🗂️ Disciplinas (HU05).
├── secretaria-semestres.html          # 🗂️ Semestres, currículo e período (HU06–HU08).
├── secretaria-cobrancas.html          # 🗂️ Notificações de cobrança (HU14).
│
├── /assets
│   ├── /css/estilo.css                # 🎨 Tema azul-marinho sobre as variáveis do Bootstrap.
│   ├── /img                           # 🖼️ Logo (SVG e PNG).
│   └── /js
│       ├── /config/config.js          # 🔧 URL e chave publishable do Supabase.
│       ├── /api/supabase.js           # 🔌 Cliente único do supabase-js.
│       ├── /auth                      # 🛡️ sessao.js (cadastro, login, logout) e guarda.js (bloqueio por papel).
│       ├── /services                  # 🗄️ Um arquivo por tabela: perfis, cursos, disciplinas, semestres,
│       │                              #    ofertas, matriculas e cobrancas.
│       ├── /models                    # 🧬 Regras das classes do diagrama (funções puras) e enums.js.
│       ├── /components                # 🧱 navbar, alerta, tabela e modal de confirmação.
│       ├── /controllers               # 🎮 Um por página, mais pagina-protegida.js (guarda + navbar).
│       └── /utils                     # 🛠️ dom, datas, formatar e erros.
│
├── /tests/models                     # 🧪 Testes unitários das regras (node --test).
│
├── /supabase
│   ├── schema.sql                     # 💾 Tabelas, triggers, funções, permissões, RLS e dados de exemplo.
│   ├── /migracoes                     # 🔁 Alterações no banco já instalado, sem apagar dados.
│   └── /testes                        # 🧪 Testes do schema num PostgreSQL local (opcional).
│
└── /docs
    ├── README.md                      # 📚 Índice e tabela de versões dos modelos.
    ├── decisoes.md                    # 🧭 Decisões, regras de negócio e histórico de mudanças.
    ├── roteiro-de-testes.md           # ✅ Teste ponta a ponta manual, por história de usuário.
    ├── apresentacao.md                # 🎤 Roteiro da apresentação (modelo × código e demonstração).
    ├── /img/telas                     # 🖼️ Capturas de tela usadas no README.
    └── /modelos
        ├── /v1                        # 🗂️ Modelo de Análise.
        ├── /v2                        # 🗂️ Projeto Estrutural.
        └── /v3                        # 🗂️ Implementação e correção dos diagramas (atual).
```

---

## 🎥 Demonstração

### 🌐 Aplicação Web

| Tela | Captura de Tela |
| :---: | :---: |
| **Login** | <img src="./docs/img/telas/login.png" alt="Tela de login do Sistema de Matrículas" width="600px"> |

O passo a passo da demonstração ao vivo, com as telas de cada papel, está no [roteiro da apresentação](./docs/apresentacao.md#4-demonstração-ao-vivo-6-min).

---

## 🧪 Testes

### Banco de dados (regras de negócio e permissões)

O arquivo [`supabase/testes/testar_schema.py`](./supabase/testes/testar_schema.py) roda o `schema.sql` num PostgreSQL local que imita o Supabase (papéis `anon` e `authenticated`, tabela `auth.users` e função `auth.uid()`, definidos em `simulacao-supabase.sql`). Depois simula cada papel fazendo cada ação. São **67 verificações**, entre elas:

- cadastro cria perfil pendente; ninguém se autopromove; visitante não lê nada;
- currículo só muda em planejamento; semestre sem ofertas não abre;
- limites de 4 obrigatórias e 2 optativas; disciplina de outro curso; matrícula duplicada;
- 60 vagas: a oferta fica lotada no 60º aluno e volta a aberta com um cancelamento;
- aluno não vê matrículas de colegas, mas vê as vagas; professor só vê os próprios alunos;
- notificação de cobrança só pela função do banco;
- professor que leciona e aluno com matrículas não trocam de papel;
- encerramento: 3 ou mais inscritos ativam a oferta, menos de 3 cancelam; nada muda depois.

Resultado na última execução: **67/67**. O teste é opcional e exige PostgreSQL instalado. Ele não é necessário para usar o sistema.

### Regras do front-end (testes unitários)

As funções de `assets/js/models/` são puras: não acessam o banco nem a tela. Por isso são testadas com o executor nativo do Node, **sem instalar nenhuma dependência**:

```bash
npm test
```

| Arquivo | O que testa | Testes |
|---------|-------------|--------|
| [`tests/models/usuario.test.js`](./tests/models/usuario.test.js) | Aprovação (RN08), página inicial por papel (HU02) e validação do cadastro (HU01) | 6 |
| [`tests/models/secretaria.test.js`](./tests/models/secretaria.test.js) | Aprovação com nome, curso e RA (HU03), cursos (HU04), disciplinas (HU05), semestre e abertura do período (HU06, HU07, RN02) | 9 |
| [`tests/models/encerramento.test.js`](./tests/models/encerramento.test.js) | Mínimo de 3 alunos (RN04), quando é possível encerrar e aviso de encerramento antecipado (HU08) | 3 |
| [`tests/models/aluno.test.js`](./tests/models/aluno.test.js) | Limites 4 + 2 (RN01), período (RN02), vagas (RN03), curso (RN05), duplicada (RN06), cancelamento (HU10), confirmação (HU11, RN07), ciclo de vida da matrícula e resumo da cobrança | 12 |

### Testes ponta a ponta

- **Roteiro manual:** [docs/roteiro-de-testes.md](./docs/roteiro-de-testes.md), com um bloco de passos e resultados esperados por história de usuário (HU01 a HU14).
- **Durante o desenvolvimento:** cada fase foi testada num navegador automatizado (Puppeteer) contra um Supabase simulado, cobrindo login e guarda de páginas, painel da secretaria, matrícula do aluno, cobranças, encerramento e tela do professor. Depois, os fluxos principais foram conferidos no Supabase real. Esses scripts não fazem parte do repositório, porque dependem de ferramentas que o projeto não usa.

---

## 🔗 Documentações utilizadas

* 📖 **Interface:** [Documentação do **Bootstrap 5**](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
* 📖 **Banco de dados:** [Documentação do **Supabase**](https://supabase.com/docs)
* 📖 **Biblioteca JavaScript:** [Referência do **supabase-js**](https://supabase.com/docs/reference/javascript/introduction)
* 📖 **Autenticação:** [**Supabase Auth**](https://supabase.com/docs/guides/auth)
* 📖 **Segurança:** [**Row Level Security** no Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)
* 📖 **Diagramas:** [Documentação do **Mermaid**](https://mermaid.js.org/intro/)
* 📖 **Guia de Estilo:** [**Conventional Commits** (Padrão de Mensagens)](https://www.conventionalcommits.org/en/v1.0.0/)
* 📖 **Documentação Interna:** [Modelos UML e decisões do projeto](./docs/README.md), [roteiro de testes](./docs/roteiro-de-testes.md) e [roteiro da apresentação](./docs/apresentacao.md)

---

## 👥 Autores

| 👤 Nome | 🖼️ Foto | :octocat: GitHub | 💼 LinkedIn | 📤 Gmail |
|---------|----------|-----------------|-------------|-----------|
| Gabriel Carvalho Soares | <div align="center"><img src="https://github.com/gabrielcarvalhosoa.png" width="70px" height="70px"></div> | <div align="center"><a href="https://github.com/gabrielcarvalhosoa"><img src="https://joaopauloaramuni.github.io/image/github6.png" width="50px" height="50px"></a></div> | <div align="center"><a href="https://www.linkedin.com/in/gabrielcarvalhosoa/"><img src="https://joaopauloaramuni.github.io/image/linkedin2.png" width="50px" height="50px"></a></div> | <div align="center"><a href="mailto:gabrielcarvsoa@gmail.com"><img src="https://joaopauloaramuni.github.io/image/gmail3.png" width="50px" height="50px"></a></div> |

---

## 🤝 Contribuição

1.  Faça um `fork` do projeto.
2.  Crie uma branch para sua feature (`git checkout -b feature/minha-feature`).
3.  Faça commit das suas mudanças (`git commit -m 'feat: adiciona nova funcionalidade X'`). **(Utilize [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/))**
4.  Faça o `push` para a branch (`git push origin feature/minha-feature`).
5.  Abra um **Pull Request (PR)**.

> [!IMPORTANT]
> 📝 **Regras:** verifique o arquivo [`CONTRIBUTING.md`](./CONTRIBUTING.md) para o padrão de código e, principalmente, para a regra de **versionamento dos modelos UML**.

---

## 🙏 Agradecimentos

* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) - Pelos ensinamentos em **Desenvolvimento de Interfaces Web** e pelo template de documentação usado neste projeto.
* [**PUC Minas**](https://www.pucminas.br/) - Pelo apoio institucional e pela estrutura acadêmica.
* [**Supabase**](https://supabase.com/docs) e [**Bootstrap**](https://getbootstrap.com/) - Pelas documentações abertas que serviram de base para a implementação.

---

## 📄 Licença

Este projeto é distribuído sob a **[Licença MIT](./LICENSE)**.

---
