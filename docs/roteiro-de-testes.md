# ✅ Roteiro de testes ponta a ponta

Teste manual do sistema completo, organizado pelas histórias de usuário. Cada passo diz **o que fazer** e **o que deve acontecer**. Os critérios de aceitação estão em [modelos/v3/02-historias-de-usuario.md](./modelos/v3/02-historias-de-usuario.md).

## Preparação

1. Banco instalado com `supabase/schema.sql` (ou atualizado com as migrações) e *Confirm email* desligado (ver o [README](../README.md#-inicialização-do-banco-de-dados-supabase)).
2. Servidor local rodando: `npx serve .`
3. Contas usadas no roteiro (crie pela tela de cadastro, exceto a secretaria, promovida pelo SQL):

| Papel | Exemplo de e-mail |
|-------|-------------------|
| Secretaria | `secretaria@email.com` |
| Professor | `paulo.lima@email.com` |
| Alunos (Engenharia de Software) | `ana.souza@email.com`, `bruno.souza@email.com`, `helena.souza@email.com` |
| Aluno de outro curso (opcional) | `caio@email.com` (Ciência da Computação) |

> Dica: use uma janela anônima para o segundo usuário, assim dá para ficar logado como secretaria e como aluno ao mesmo tempo.

---

## HU01 — Solicitar cadastro
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Em **Solicitar cadastro**, enviar com e-mail `teste@` | Mensagem "Informe um e-mail válido." |
| 2 | Senha e confirmação diferentes | "As senhas não conferem." |
| 3 | E-mail de uma conta que já existe | "Já existe uma conta com este e-mail." |
| 4 | Dados corretos | Vai para "Cadastro em análise", com o nome digitado |
| 5 | No SQL Editor: `select nome, status from perfis order by criado_em desc limit 1;` | A conta nova aparece como `pendente` |

## HU02 — Fazer login e guarda de páginas
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Login com senha errada | "E-mail ou senha incorretos." |
| 2 | Login de cada papel | Aluno → Matrícula; professor → Minhas turmas; secretaria → Usuários |
| 3 | Logado como aluno, digitar `/secretaria-cursos.html` | Volta para a página do aluno |
| 4 | Logado como pendente, digitar `/aluno.html` | Volta para "Cadastro em análise" |
| 5 | Clicar em **Sair** e digitar `/aluno.html` | Volta para o login |

## HU03 — Gerenciar usuários
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | **Usuários → Pendentes → Aprovar**, papel aluno, sem curso | "Escolha o curso do aluno." |
| 2 | Aprovar com curso e RA | Mensagem de sucesso; o contador de pendentes diminui |
| 3 | Aprovar outro como professor | Curso e RA somem do formulário; aprovado |
| 4 | **Recusar** um pendente | Pede confirmação; aparece como Recusado em **Todos** |
| 5 | Em **Todos**, **Aprovar** o recusado | Abre o formulário de aprovação |
| 6 | **Editar** um aluno e corrigir o nome | Nome atualizado na lista |
| 7 | **Editar** a própria secretaria | Só o campo nome aparece |
| 8 | Trocar para aluno o papel de um professor que já leciona | "Este professor leciona ofertas…" |

## HU04 — Manter cursos
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Cadastrar com créditos `0` | "Os créditos devem ser um número inteiro maior que zero." |
| 2 | Cadastrar com o nome de um curso existente | "Já existe um curso com este nome." |
| 3 | Editar um curso | Valores atualizados |
| 4 | Excluir "Engenharia de Software" | "Não é possível excluir o curso: ele tem disciplinas cadastradas." |
| 5 | Excluir um curso novo, sem disciplinas | Excluído |

## HU05 — Manter disciplinas
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Filtrar por **Optativas** e por curso | A lista se ajusta aos filtros |
| 2 | Cadastrar com código em minúsculas (`es301`) | Salvo como `ES301` |
| 3 | Cadastrar com um código existente | "Já existe uma disciplina com este código." |
| 4 | Excluir uma disciplina que já foi oferecida | Mensagem explicando que não é possível |

## HU06 — Gerar o currículo do semestre
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Criar semestre com identificador `2027-2` | "Use o formato ano/semestre, por exemplo 2027/1." |
| 2 | Criar `2027/2` com fim antes do início | "O fim das matrículas não pode ser antes do início." |
| 3 | Criar `2027/2` corretamente | Semestre criado e selecionado, em Planejamento |
| 4 | Adicionar ES101 a ES105 e ES201 a ES203 com o professor | 8 linhas no currículo; disciplinas usadas somem do seletor |
| 5 | Remover uma disciplina | Pede confirmação e remove |

## HU07 — Abrir o período de matrículas
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | **Abrir matrículas** num semestre sem disciplinas | "Adicione pelo menos uma disciplina ao currículo antes de abrir." |
| 2 | Abrir com disciplinas | Pede confirmação; status Matrículas abertas; currículo travado |
| 3 | Tentar abrir um segundo semestre | "Já existe outro semestre com matrículas abertas." |

## HU09 — Matricular-se
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Como aluno de ES, abrir **Matrícula** | Só disciplinas de Engenharia de Software, com vagas `60 / 60` |
| 2 | Matricular em 4 obrigatórias | Contador `4 / 4`; a 5ª mostra "Limite de 4 obrigatórias atingido." |
| 3 | Matricular em 2 optativas | Contador `2 / 2`; a 3ª fica bloqueada |
| 4 | Ver as vagas da turma | `59 / 60` nas turmas escolhidas |
| 5 | Como aluno de outro curso | Só as disciplinas do curso dele |

## HU10 — Cancelar matrícula
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | **Cancelar** uma matrícula | Pede confirmação; contador diminui; vaga volta |
| 2 | A disciplina cancelada | Volta a ter o botão **Matricular** |

## HU11 — Confirmar inscrição
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | **Confirmar inscrição** | Lista as disciplinas; após confirmar: "Inscrição confirmada: N disciplina(s)…" |
| 2 | Cancelar ou matricular depois | Aviso "Você alterou suas matrículas depois da última confirmação… Confirme de novo." |
| 3 | Confirmar de novo | Nova notificação gerada |

## HU12 — Consultar minhas matrículas
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Durante o período | Matrícula e situação da turma para cada disciplina; canceladas no fim |
| 2 | Escolher um semestre encerrado | Sem lista de ofertas nem contadores; matrículas Efetivadas e Não efetivadas |

## HU13 — Consultar alunos matriculados
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Como professor | Um cartão por turma, com `N / 60 alunos` e a lista (nome, RA, e-mail) |
| 2 | Turma com menos de 3 alunos | Aviso "a turma será cancelada no encerramento" |
| 3 | Depois do encerramento | Turmas canceladas explicam o motivo |

## HU08 — Encerrar o período
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | Matricular 3 alunos numa disciplina e 1 aluno em outra | — |
| 2 | **Encerrar período** antes da data final | Prévia com aviso de encerramento antecipado e resultado por turma |
| 3 | Confirmar | "N turma(s) ativada(s) e M cancelada(s)"; semestre Encerrado; botões bloqueados |
| 4 | Como aluno | Efetivada na turma com 3; Não efetivada na outra |

## HU14 — Consultar notificações de cobrança
| # | Ação | Resultado esperado |
|---|------|--------------------|
| 1 | **Cobranças** como secretaria | Notificações da mais recente para a mais antiga, com aluno, RA e resumo por tipo |
| 2 | Filtrar por semestre | A lista se ajusta |

---

## Registro da execução

| Data | Quem | Ambiente | Resultado |
|------|------|----------|-----------|
| 01/12/2026 | Gabriel | Supabase real + Edge (Windows) | Fluxos principais de cada fase conferidos durante o desenvolvimento (Fases 4 a 7) |
|  |  |  | *Preencha aqui a execução completa deste roteiro antes da apresentação.* |
