# Diagrama de Casos de Uso — Sistema de Matrículas

> O Mermaid não tem um tipo nativo de diagrama de casos de uso. Os atores são representados por círculos, os casos de uso por elipses (estádios) e o limite do sistema por um retângulo. Setas tracejadas indicam `<<include>>`.

## Atores

| Ator | Descrição |
|------|-----------|
| **Visitante** | Pessoa sem conta. |
| **Usuário** | Ator genérico: qualquer pessoa com conta. **Aluno, Professor e Secretaria são especializações de Usuário** e herdam o caso de uso de login. |
| **Aluno** | Usuário aprovado com papel de aluno, vinculado a um curso. |
| **Professor** | Usuário aprovado com papel de professor. |
| **Secretaria** | Usuário que mantém cursos, disciplinas, usuários e currículos. |
| **Sistema de Cobranças** | Sistema externo, notificado quando um aluno confirma a inscrição no semestre. |

## Diagrama

```mermaid
flowchart LR
    Visitante((Visitante))
    Usuario((Usuário))
    Aluno((Aluno))
    Professor((Professor))
    Secretaria((Secretaria))
    Cobranca((Sistema de<br/>Cobranças))

    subgraph SM [Sistema de Matrículas]
        UC01([UC01 Solicitar cadastro])
        UC02([UC02 Fazer login])
        UC09([UC09 Matricular-se em disciplina])
        UC10([UC10 Cancelar matrícula])
        UC09a([Verificar período,<br/>vagas e limites])
        UC11([UC11 Confirmar inscrição no semestre])
        UC11a([Notificar sistema<br/>de cobranças])
        UC12([UC12 Consultar minhas matrículas])
        UC13([UC13 Consultar alunos matriculados])
        UC03([UC03 Gerenciar usuários])
        UC04([UC04 Manter cursos])
        UC05([UC05 Manter disciplinas])
        UC06([UC06 Gerar currículo do semestre])
        UC07([UC07 Abrir período de matrículas])
        UC08([UC08 Encerrar período de matrículas])
        UC08a([Avaliar ofertas:<br/>ativar ou cancelar])
        UC14([UC14 Consultar notificações<br/>de cobrança])
    end

    Visitante --- UC01
    Usuario --- UC02
    Aluno --- UC09
    Aluno --- UC10
    Aluno --- UC11
    Aluno --- UC12
    UC13 --- Professor

    UC09 -.->|include| UC09a
    UC10 -.->|include| UC09a
    UC11 -.->|include| UC11a
    UC08 -.->|include| UC08a

    UC03 --- Secretaria
    UC04 --- Secretaria
    UC05 --- Secretaria
    UC06 --- Secretaria
    UC07 --- Secretaria
    UC08 --- Secretaria
    UC14 --- Secretaria
    UC11a --- Cobranca
```

## Descrição resumida

| Código | Caso de uso | Ator principal | Regras |
|--------|-------------|----------------|--------|
| UC01 | Solicitar cadastro | Visitante | D02 |
| UC02 | Fazer login (e logout) | Usuário (herdado por Aluno, Professor e Secretaria) | RN08 |
| UC03 | Gerenciar usuários: aprovar ou recusar cadastro, definir papel, vincular aluno a um curso, corrigir nomes | Secretaria | D02, D13, D14, RN08 |
| UC04 | Manter cursos (nome, créditos) | Secretaria | — |
| UC05 | Manter disciplinas (código, nome, tipo, curso) | Secretaria | I01 |
| UC06 | Gerar currículo do semestre: criar o semestre e suas ofertas (disciplina + professor) | Secretaria | I02, RN10 |
| UC07 | Abrir período de matrículas | Secretaria | I03 |
| UC08 | Encerrar período de matrículas, ativando ou cancelando cada oferta | Secretaria | RN04 |
| UC09 | Matricular-se em disciplina | Aluno | RN01, RN02, RN03, RN05, RN06 |
| UC10 | Cancelar matrícula | Aluno | RN02, RN03 |
| UC11 | Confirmar inscrição no semestre e notificar o sistema de cobranças | Aluno | I04, RN07 |
| UC12 | Consultar minhas matrículas e o status de cada turma | Aluno | — |
| UC13 | Consultar alunos matriculados em cada disciplina que leciona | Professor | RN09 |
| UC14 | Consultar notificações de cobrança | Secretaria | D03 |
