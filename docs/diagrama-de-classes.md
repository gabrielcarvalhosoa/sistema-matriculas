# Diagrama de Classes — Sistema de Matrículas

> Como no laboratório anterior, o código **não usa a palavra-chave `class`**. Cada classe do diagrama vira:
> - um **registro** em uma tabela do Supabase (os atributos), e
> - um **módulo de regras** em `assets/js/models/` (os métodos que validam e decidem), com o acesso ao banco em `assets/js/services/`.
>
> A herança `Usuario → Aluno / Professor / Secretaria` fica na tabela `perfis`, com a coluna `papel`.

```mermaid
classDiagram
    direction LR

    class Usuario {
        +uuid id
        +string nome
        +string email
        +Papel papel
        +StatusCadastro status
        +datetime criadoEm
        +solicitarCadastro(nome, email, senha)
        +entrar(email, senha)
        +sair()
        +estaAprovado() bool
        +paginaInicial() string
        +validarCadastro(dados)$ Validacao
    }

    class Aluno {
        +string ra
        +int cursoId
        +matricular(oferta) Matricula
        +cancelarMatricula(matricula)
        +confirmarInscricao(semestre) NotificacaoCobranca
        +listarMatriculas(semestre) Matricula[]
        +contarPorTipo(semestre) map
    }

    class Professor {
        +listarOfertas(semestre) Oferta[]
        +listarAlunos(oferta) Aluno[]
    }

    class Secretaria {
        +aprovarCadastro(usuario, papel, cursoId, ra)
        +recusarCadastro(usuario)
        +corrigirNome(usuario, nome)
        +validarNome(nome)$ Validacao
        +gerarCurriculo(semestre, ofertas)
        +abrirPeriodo(semestre)
        +encerrarPeriodo(semestre)
    }

    class Curso {
        +int id
        +string nome
        +int creditos
        +listarDisciplinas() Disciplina[]
        +validar(dados)$ Validacao
    }

    class Disciplina {
        +int id
        +string codigo
        +string nome
        +TipoDisciplina tipo
        +int cursoId
        +validar(dados)$ Validacao
    }

    class Semestre {
        +int id
        +string identificador
        +date inicioMatriculas
        +date fimMatriculas
        +StatusSemestre status
        +estaComMatriculasAbertas(hoje) bool
        +abrir()
        +encerrar()
        +encerramentoAntecipado(hoje) bool
        +validar(dados)$ Validacao
    }

    class Oferta {
        +int id
        +int semestreId
        +int disciplinaId
        +uuid professorId
        +StatusOferta status
        +int CAPACIDADE = 60$
        +int MINIMO_ALUNOS = 3$
        +totalInscritos() int
        +temVaga() bool
        +vagasRestantes() int
        +avaliarEncerramento() StatusOferta
    }

    class Matricula {
        +int id
        +uuid alunoId
        +int ofertaId
        +StatusMatricula status
        +datetime criadaEm
        +cancelar()
        +efetivar()
        +naoEfetivar()
        +estaAtiva() bool
    }

    class NotificacaoCobranca {
        +int id
        +uuid alunoId
        +int semestreId
        +ItemCobranca[] itens
        +datetime criadaEm
        +resumir() map
        +estaDesatualizada(matriculas) bool
    }

    class SistemaCobrancas {
        <<external>>
        +receber(notificacao)
    }

    class Papel {
        <<enumeration>>
        ALUNO
        PROFESSOR
        SECRETARIA
    }
    class StatusCadastro {
        <<enumeration>>
        PENDENTE
        APROVADO
        RECUSADO
    }
    class TipoDisciplina {
        <<enumeration>>
        OBRIGATORIA
        OPTATIVA
    }
    class StatusSemestre {
        <<enumeration>>
        PLANEJAMENTO
        MATRICULAS_ABERTAS
        ENCERRADO
    }
    class StatusOferta {
        <<enumeration>>
        ABERTA
        LOTADA
        ATIVA
        CANCELADA
    }
    class StatusMatricula {
        <<enumeration>>
        ATIVA
        CANCELADA
        EFETIVADA
        NAO_EFETIVADA
    }

    Usuario <|-- Aluno
    Usuario <|-- Professor
    Usuario <|-- Secretaria

    Curso "1" *-- "0..*" Disciplina : é constituído por
    Curso "1" o-- "0..*" Aluno : pertence
    Semestre "1" *-- "0..*" Oferta : currículo
    Disciplina "1" -- "0..*" Oferta : é oferecida em
    Professor "1" -- "0..*" Oferta : leciona
    Aluno "1" -- "0..*" Matricula : faz
    Oferta "1" -- "0..60" Matricula : recebe
    Aluno "1" -- "0..*" NotificacaoCobranca : gera
    Semestre "1" -- "0..*" NotificacaoCobranca : referente a
    NotificacaoCobranca ..> SistemaCobrancas : enviada para
    Secretaria ..> Semestre : gerencia
```

> `Validacao` é o retorno padrão das regras: `{ ok, motivo }`. Métodos sublinhados (`$`) são estáticos: validam dados antes de o objeto existir.

## Onde cada classe fica no código

| Classe | Tabela no Supabase | Módulo de regras (`models/`) | Acesso a dados (`services/`) |
|--------|--------------------|------------------------------|------------------------------|
| Usuario, Aluno, Professor, Secretaria | `perfis` (+ `auth.users`) | `usuario.js`, `aluno.js`, `secretaria.js` (Professor só tem leituras, que ficam nos services) | `perfis-service.js`; Professor: `ofertas-service.js`, `matriculas-service.js` |
| Curso | `cursos` | `curso.js` | `cursos-service.js` |
| Disciplina | `disciplinas` | `disciplina.js` | `disciplinas-service.js` |
| Semestre | `semestres` | `semestre.js` | `semestres-service.js` |
| Oferta | `ofertas` | `oferta.js` | `ofertas-service.js` |
| Matricula | `matriculas` | `matricula.js` | `matriculas-service.js` |
| NotificacaoCobranca | `notificacoes_cobranca` | `notificacao-cobranca.js` | `cobrancas-service.js` |
| SistemaCobrancas | — (externo, simulado pela tabela) | — | `cobrancas-service.js` |

## Onde cada método fica no código

Cada método do diagrama se divide em até três partes: a **regra** (função pura em `models/`), a **gravação ou leitura** (`services/` ou `auth/`) e, quando a regra precisa ser garantida, a **verificação no banco** (`supabase/schema.sql`).

| Classe.método | Regra (`assets/js/models/`) | Dados (`services/`, `auth/auth.js`) | Garantia no banco |
|---------------|-----------------------------|------------------------------|-------------------|
| Usuario.solicitarCadastro | `usuario.validarCadastro` | `auth.cadastrar` | trigger `ao_criar_usuario` |
| Usuario.entrar | — | `auth.entrar` | Supabase Auth |
| Usuario.sair | — | `auth.sair` | — |
| Usuario.estaAprovado | `usuario.estaAprovado` | `auth.exigirPapel` (usa a regra do model) | função `meu_papel()` + RLS |
| Usuario.paginaInicial | `usuario.paginaInicial` | `auth.exigirPapel` (redireciona) | — |
| Aluno.matricular | `aluno.podeMatricular` | `matriculas-service.matricular` | trigger `validar_matricula` |
| Aluno.cancelarMatricula | `aluno.podeCancelar` | `matriculas-service.cancelar` | trigger `validar_matricula` |
| Aluno.confirmarInscricao | `aluno.podeConfirmarInscricao` | `cobrancas-service.confirmarInscricao` | função `confirmar_inscricao()` |
| Aluno.listarMatriculas | — | `matriculas-service.listarMinhas` | RLS de `matriculas` |
| Aluno.contarPorTipo | `aluno.contarPorTipo` | — | — |
| Professor.listarOfertas | — | `ofertas-service.listarDoProfessor` | RLS de `ofertas` |
| Professor.listarAlunos | — | `matriculas-service.listarAlunosDaOferta` (só ativas e efetivadas) | RLS de `perfis` e `matriculas` |
| Secretaria.aprovarCadastro | `secretaria.validarAprovacao` | `perfis-service.aprovar` / `atualizar` | trigger `validar_perfil` (inclui a troca de papel com vínculos) + constraint |
| Secretaria.recusarCadastro | — | `perfis-service.recusar` | RLS de `perfis` |
| Secretaria.corrigirNome / validarNome | `secretaria.validarNome` | `perfis-service.renomear` (contas da secretaria) ou `perfis-service.atualizar` | trigger `validar_perfil` |
| Secretaria.gerarCurriculo | — | `semestres-service.criar`, `ofertas-service.criar` | trigger `validar_oferta` |
| Secretaria.abrirPeriodo / Semestre.abrir | `semestre.podeAbrir` | `semestres-service.abrirPeriodo` | trigger `validar_semestre` |
| Secretaria.encerrarPeriodo / Semestre.encerrar | `semestre.podeEncerrar` | `semestres-service.encerrarPeriodo` | função `encerrar_periodo()` |
| Semestre.estaComMatriculasAbertas | `semestre.estaComMatriculasAbertas` | — | função `hoje_sp()` nos triggers |
| Semestre.encerramentoAntecipado | `semestre.encerramentoAntecipado` | — | — (só avisa na prévia) |
| Curso.listarDisciplinas | — | `disciplinas-service.listar` | — |
| Curso / Disciplina / Semestre.validar | `curso.validarCurso`, `disciplina.validarDisciplina`, `semestre.validarSemestre` | `*-service.criar/atualizar` | constraints `check` e `unique` |
| Oferta.totalInscritos | — | `ofertas-service.contarInscritos` | função `inscritos_por_oferta()` |
| Oferta.temVaga / vagasRestantes | `oferta.temVaga`, `oferta.vagasRestantes` | — | trigger `validar_matricula` |
| Oferta.avaliarEncerramento | `oferta.avaliarEncerramento` | — | função `encerrar_periodo()` |
| Matricula.cancelar / efetivar / naoEfetivar | `matricula.transicaoPermitida` | `matriculas-service.cancelar` | trigger `validar_matricula` |
| Matricula.estaAtiva | `matricula.estaAtiva` | — | — |
| NotificacaoCobranca.resumir | `notificacao-cobranca.resumir` | `cobrancas-service.listar` | RLS de `notificacoes_cobranca` |
| NotificacaoCobranca.estaDesatualizada | `notificacao-cobranca.estaDesatualizada` | `cobrancas-service.listar` (última do aluno) | — |
| SistemaCobrancas.receber | — | — | inserção em `notificacoes_cobranca` (simulação) |

> As duas tabelas foram conferidas contra o código: cada arquivo citado existe, e cada função citada é exportada pelo módulo indicado.

## Regras validadas em dois lugares

As regras que podem ser burladas por quem chama a API direto (RN01, RN02, RN03, RN06) são verificadas **no JavaScript**, para dar a mensagem certa ao usuário, e **no banco** (trigger e RLS), para garantir. Exemplo: dois alunos clicando ao mesmo tempo na última vaga.

## Ciclo de vida (diagramas de estados)

### Semestre

```mermaid
stateDiagram-v2
    [*] --> PLANEJAMENTO : secretaria cria o semestre
    PLANEJAMENTO --> PLANEJAMENTO : adicionar ou remover ofertas
    PLANEJAMENTO --> MATRICULAS_ABERTAS : abrirPeriodo()<br/>[tem ofertas e nenhum outro aberto]
    MATRICULAS_ABERTAS --> ENCERRADO : encerrarPeriodo()
    ENCERRADO --> [*]
```

### Oferta (disciplina no semestre)

```mermaid
stateDiagram-v2
    [*] --> ABERTA : incluída no currículo
    ABERTA --> LOTADA : 60ª matrícula ativa
    LOTADA --> ABERTA : cancelamento libera vaga
    ABERTA --> ATIVA : encerramento [inscritos >= 3]
    LOTADA --> ATIVA : encerramento
    ABERTA --> CANCELADA : encerramento [inscritos < 3]
    ATIVA --> [*]
    CANCELADA --> [*]
```

### Matrícula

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

### Cadastro de usuário

```mermaid
stateDiagram-v2
    [*] --> PENDENTE : solicitarCadastro()
    PENDENTE --> APROVADO : secretaria aprova e define o papel
    PENDENTE --> RECUSADO : secretaria recusa
    RECUSADO --> APROVADO : secretaria revê a decisão
    APROVADO --> [*]
```
