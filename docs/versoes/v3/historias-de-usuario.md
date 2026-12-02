# Histórias de Usuário — Sistema de Matrículas

Formato: **Como** [ator], **quero** [ação], **para** [benefício]. Cada história tem critérios de aceitação verificáveis e aponta para o caso de uso correspondente.

> Esta é a mesma lista publicada no README do repositório, como pede o enunciado.
> Na v3, todos os critérios estão marcados: foram implementados e conferidos (ver o [roteiro de testes](../../../README.md#-testes)).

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
