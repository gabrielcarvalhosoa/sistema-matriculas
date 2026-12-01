<!-- README baseado no template do Prof. Dr. João Paulo Aramuni -->

---

# 🎓 Sistema de Matrículas 👨‍💻

> [!NOTE]
> Sistema web para uma universidade informatizar suas matrículas: a secretaria monta o currículo do semestre, os alunos se matriculam dentro do período, os professores consultam suas turmas e o sistema de cobranças é notificado a cada inscrição.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este repositório contém o <b>Laboratório 03</b> da disciplina <b>Desenvolvimento de Interfaces Web (DIW)</b> da PUC Minas. O sistema permite que a <i>secretaria</i> mantenha cursos, disciplinas e usuários e gere o currículo de cada semestre; que os <i>alunos</i> se matriculem em até <b>4 disciplinas obrigatórias e 2 optativas</b> durante o período de matrículas; e que os <i>professores</i> consultem os alunos de cada disciplina. Uma disciplina só é ativada com pelo menos <b>3</b> inscritos e aceita no máximo <b>60</b>. O projeto usa HTML5, CSS3, JavaScript e Bootstrap 5, com <b>Supabase</b> (PostgreSQL + Supabase Auth) como banco de dados e autenticação.
      </div>
    </td>
    <td>
      <div>
        <img src="https://joaopauloaramuni.github.io/image/cc-puc.jpg" alt="Logo do Projeto" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

![Versão](https://img.shields.io/badge/Versão-v0.2.0-1f3a5f?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-1f3a5f?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1f3a5f?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-1f3a5f?style=for-the-badge&logo=javascript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-1f3a5f?style=for-the-badge&logo=bootstrap&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_+_Auth-1f3a5f?style=for-the-badge&logo=supabase&logoColor=white)

| Etapa | Situação |
|-------|----------|
| Modelo de análise (casos de uso + histórias de usuário) | ✅ Concluída |
| Projeto estrutural (classes + estrutura do projeto com stubs) | 🔄 Diagrama de classes pronto, estrutura em andamento |
| Implementação do protótipo | ⏳ Pendente |
| Correção dos diagramas | ⏳ Contínua, conforme feedback em aula |

---

## 📚 Índice
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Modelos UML](#modelos-uml)
- [Documentações utilizadas](#-documentações-utilizadas)

---

## 📝 Sobre o Projeto

**Por que existe:** a universidade fazia as matrículas sem um sistema e quer informatizar o processo, desde a montagem do currículo até a cobrança.

**Que problema resolve:**
- A secretaria passa a controlar em um só lugar cursos, disciplinas, professores, alunos e o currículo de cada semestre.
- O aluno se matricula sozinho, dentro do período, e o sistema aplica as regras automaticamente: limite de 4 obrigatórias e 2 optativas, 60 vagas por disciplina e mínimo de 3 alunos para a disciplina acontecer.
- O professor sabe, a qualquer momento, quem está matriculado nas suas disciplinas.
- O sistema de cobranças recebe a lista de disciplinas de cada aluno assim que ele confirma a inscrição.

**Contexto:** projeto acadêmico do Laboratório 03 da disciplina DIW (PUC Minas), com dados fictícios.

**Regras de negócio e decisões:** estão registradas em [docs/decisoes.md](./docs/decisoes.md).

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação com Supabase Auth:** cadastro, login e logout. Novas contas ficam pendentes até a secretaria aprovar e definir o papel.
- 🗂️ **Cadastros da secretaria:** cursos (nome e créditos), disciplinas (obrigatórias ou optativas) e usuários (alunos e professores).
- 📅 **Currículo e período de matrículas:** criação do semestre, escolha das disciplinas oferecidas e de seus professores, abertura e encerramento do período.
- 📝 **Matrícula do aluno:** até 4 obrigatórias e 2 optativas, com controle de vagas (máximo de 60) e cancelamento dentro do período.
- ✅ **Encerramento automático:** disciplinas com 3 ou mais inscritos são ativadas; as demais são canceladas.
- 👩‍🏫 **Consulta do professor:** lista de alunos matriculados em cada disciplina que leciona.
- 💳 **Notificação ao sistema de cobranças:** gerada quando o aluno confirma a inscrição no semestre, com tela de consulta para a secretaria.

---

## 📖 Histórias de Usuário

Formato: **Como** [ator], **quero** [ação], **para** [benefício]. Os casos de uso correspondentes estão em [docs/modelos/v1/01-casos-de-uso.md](./docs/modelos/v1/01-casos-de-uso.md).

### HU01 — Solicitar cadastro (UC01)
**Como** visitante, **quero** criar uma conta com nome, e-mail e senha, **para** poder acessar o sistema depois de aprovado.
- [ ] O formulário exige nome, e-mail válido e senha com pelo menos 6 caracteres.
- [ ] A conta é criada no Supabase Auth com status **pendente**.
- [ ] Um e-mail já cadastrado mostra mensagem de erro.
- [ ] Após o cadastro, o usuário vê um aviso de que precisa aguardar a aprovação da secretaria.

### HU02 — Fazer login (UC02)
**Como** usuário, **quero** entrar com e-mail e senha, **para** acessar as funções do meu papel.
- [ ] Credenciais inválidas mostram mensagem de erro, sem revelar qual campo está errado.
- [ ] Usuário aprovado é levado à página inicial do seu papel (aluno, professor ou secretaria).
- [ ] Usuário pendente ou recusado vê apenas a tela de aviso.
- [ ] Páginas de um papel não abrem para usuários de outro papel nem sem login.
- [ ] Há um botão **Sair** em todas as páginas internas.

### HU03 — Aprovar cadastros (UC03)
**Como** secretaria, **quero** aprovar ou recusar cadastros pendentes e definir o papel de cada pessoa, **para** controlar quem acessa o sistema.
- [ ] A lista mostra os cadastros pendentes com nome, e-mail e data.
- [ ] Ao aprovar como **aluno**, é obrigatório escolher o curso e informar o número de matrícula (RA).
- [ ] Ao aprovar como **professor**, basta confirmar o papel.
- [ ] Recusar muda o status para **recusado**, e a pessoa não acessa o sistema.
- [ ] É possível editar o papel e o curso de usuários já aprovados.

### HU04 — Manter cursos (UC04)
**Como** secretaria, **quero** cadastrar, editar e excluir cursos com nome e número de créditos, **para** organizar as disciplinas.
- [ ] Nome e créditos (inteiro positivo) são obrigatórios.
- [ ] Não é possível excluir um curso que tenha disciplinas ou alunos vinculados.

### HU05 — Manter disciplinas (UC05)
**Como** secretaria, **quero** cadastrar, editar e excluir disciplinas de um curso, indicando se são obrigatórias ou optativas, **para** compor o currículo.
- [ ] Código, nome, tipo e curso são obrigatórios. O código é único.
- [ ] A lista pode ser filtrada por curso e por tipo.
- [ ] Não é possível excluir uma disciplina que já tenha ofertas.

### HU06 — Gerar o currículo do semestre (UC06)
**Como** secretaria, **quero** criar um semestre e escolher quais disciplinas serão oferecidas e por qual professor, **para** que os alunos possam se matricular.
- [ ] O semestre tem identificador (ex.: 2027/1), data de início e data de fim das matrículas. O fim não pode ser antes do início.
- [ ] Cada oferta liga uma disciplina a um professor. A mesma disciplina não pode ser oferecida duas vezes no mesmo semestre.
- [ ] Ofertas só podem ser adicionadas ou removidas enquanto o semestre está em **planejamento**.

### HU07 — Abrir o período de matrículas (UC07)
**Como** secretaria, **quero** abrir o período de matrículas de um semestre, **para** liberar as inscrições.
- [ ] Só é possível abrir um semestre em planejamento que tenha pelo menos uma oferta.
- [ ] Não pode haver dois semestres com matrículas abertas ao mesmo tempo.

### HU08 — Encerrar o período de matrículas (UC08)
**Como** secretaria, **quero** encerrar o período de matrículas, **para** saber quais disciplinas vão ocorrer.
- [ ] Antes de confirmar, o sistema mostra quantos inscritos cada oferta tem e qual será o resultado.
- [ ] Ofertas com 3 ou mais inscritos ficam **ativas**. As demais ficam **canceladas**.
- [ ] Matrículas em ofertas ativas ficam **efetivadas**. Em ofertas canceladas, ficam **não efetivadas**.
- [ ] Depois de encerrado, o semestre não aceita matrículas nem cancelamentos.

### HU09 — Matricular-se em disciplinas (UC09)
**Como** aluno, **quero** escolher disciplinas do meu curso no semestre aberto, **para** cursá-las no semestre seguinte.
- [ ] A lista mostra apenas ofertas do semestre aberto e do meu curso, com tipo, professor e vagas restantes.
- [ ] O sistema bloqueia a 5ª obrigatória e a 3ª optativa, com mensagem explicando o limite.
- [ ] Ofertas lotadas (60 inscritos) aparecem desabilitadas.
- [ ] Fora do período de matrículas, o botão de matrícula não aparece e o servidor também recusa.
- [ ] Não é possível se matricular duas vezes na mesma oferta.

### HU10 — Cancelar matrícula (UC10)
**Como** aluno, **quero** cancelar uma matrícula feita antes, **para** trocar de disciplina dentro do período.
- [ ] O cancelamento pede confirmação.
- [ ] Só é permitido durante o período de matrículas.
- [ ] A vaga é liberada e, se a oferta estava lotada, volta a aceitar matrículas.

### HU11 — Confirmar inscrição no semestre (UC11)
**Como** aluno, **quero** confirmar minha inscrição, **para** que o sistema de cobranças saiba quais disciplinas devo pagar.
- [ ] O botão só fica ativo com pelo menos uma matrícula ativa e durante o período.
- [ ] A confirmação grava uma notificação de cobrança com as disciplinas ativas e a data.
- [ ] Se eu alterar as matrículas depois, posso confirmar de novo, e uma nova notificação é gerada.
- [ ] Recebo uma mensagem de sucesso com o resumo enviado.

### HU12 — Consultar minhas matrículas (UC12)
**Como** aluno, **quero** ver minhas matrículas por semestre, **para** acompanhar o status de cada turma.
- [ ] A lista mostra disciplina, tipo, professor, status da matrícula e status da oferta.
- [ ] Os contadores mostram quantas obrigatórias (de 4) e optativas (de 2) estão em uso.

### HU13 — Consultar alunos matriculados (UC13)
**Como** professor, **quero** ver a lista de alunos matriculados em cada disciplina que leciono, **para** me preparar para as turmas.
- [ ] Aparecem apenas as ofertas em que sou o professor.
- [ ] Para cada oferta, vejo o total de inscritos e a lista com nome, RA e e-mail dos alunos com matrícula ativa ou efetivada.

### HU14 — Consultar notificações de cobrança (UC14)
**Como** secretaria, **quero** ver as notificações enviadas ao sistema de cobranças, **para** conferir o que foi cobrado de cada aluno.
- [ ] A lista mostra aluno, semestre, data e disciplinas de cada notificação, da mais recente para a mais antiga.
- [ ] É possível filtrar por semestre.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

* **Estrutura e lógica:** HTML5, CSS3 e JavaScript (ES Modules, sem etapa de build)
* **Interface:** Bootstrap 5 e Bootstrap Icons (via CDN)

### 🖥️ Back-end (BaaS)

* **Banco de dados:** Supabase (PostgreSQL), com regras críticas em triggers e permissões em políticas RLS
* **Autenticação:** Supabase Auth (e-mail e senha)
* **Acesso:** biblioteca oficial `supabase-js` (via CDN)

### ⚙️ Ferramentas

* **Servidor local:** `npx serve`
* **Modelagem:** diagramas UML em Mermaid, exibidos direto pelo GitHub

---

## 🏗 Arquitetura

O front-end é estático e fala direto com o Supabase. O código JavaScript é organizado em pacotes, um por responsabilidade, espelhando o diagrama de pacotes:

- **controllers:** uma por página; liga a interface aos dados.
- **components:** partes reutilizáveis da interface (navbar, tabelas, modais, alertas).
- **models:** as regras de negócio de cada classe do diagrama, como funções puras.
- **services:** consultas e gravações no Supabase, uma por tabela.
- **auth:** sessão, login e bloqueio de páginas por papel.
- **api:** o cliente único do `supabase-js`.
- **utils:** funções genéricas (datas, formatação, DOM).

**Decisão importante:** as regras que não podem ser burladas (limite de 4 + 2, 60 vagas, período aberto, permissões de cada papel) ficam **também no banco**, em triggers e políticas RLS. A chave pública do Supabase fica visível no navegador, então o JavaScript sozinho não protege os dados. Ele repete as regras para mostrar mensagens claras ao usuário.

### Modelos UML

O repositório guarda **todas as versões** dos modelos. A tabela abaixo aponta para a versão atual (**v1**). Versões anteriores, o que mudou em cada uma e como as versões são criadas estão em [docs/README.md](./docs/README.md).

| Modelo | Arquivo |
|--------|---------|
| Diagrama de casos de uso | [docs/modelos/v1/01-casos-de-uso.md](./docs/modelos/v1/01-casos-de-uso.md) |
| Histórias de usuário | [docs/modelos/v1/02-historias-de-usuario.md](./docs/modelos/v1/02-historias-de-usuario.md) |
| Diagrama de classes | [docs/modelos/v1/03-diagrama-de-classes.md](./docs/modelos/v1/03-diagrama-de-classes.md) |
| Diagramas de estados e de sequência | [docs/modelos/v1/04-ciclo-de-vida.md](./docs/modelos/v1/04-ciclo-de-vida.md) |
| Modelo de dados | [docs/modelos/v1/05-modelo-de-dados.md](./docs/modelos/v1/05-modelo-de-dados.md) |
| Diagramas de pacotes e de componentes | [docs/modelos/v1/06-pacotes-e-componentes.md](./docs/modelos/v1/06-pacotes-e-componentes.md) |

---

## 🔗 Documentações utilizadas

* 📖 **Interface:** [Documentação do Bootstrap 5](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
* 📖 **Banco de dados:** [Documentação do Supabase](https://supabase.com/docs)
* 📖 **Biblioteca JavaScript:** [Referência do supabase-js](https://supabase.com/docs/reference/javascript/introduction)
* 📖 **Autenticação:** [Supabase Auth](https://supabase.com/docs/guides/auth)
* 📖 **Diagramas:** [Documentação do Mermaid](https://mermaid.js.org/intro/)
* 📖 **Material da disciplina:** [Repositório de DIW do Prof. João Paulo Aramuni](https://github.com/joaopauloaramuni/desenvolvimento-de-interfaces-web)

---
