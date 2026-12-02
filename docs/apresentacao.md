# 🎤 Roteiro da apresentação

Duração sugerida: **15 minutos**. O foco é o que a avaliação considera: **qualidade do sistema**, **alinhamento entre modelo e código** e **atualização dos modelos**.

| Bloco | Tempo | Conteúdo |
|-------|-------|----------|
| 1 | 1 min | O problema e a solução |
| 2 | 2 min | Modelo de Análise (v1) |
| 3 | 2 min | Projeto Estrutural (v2) |
| 4 | 6 min | Demonstração ao vivo |
| 5 | 3 min | Modelo × código e a evolução até a v3 |
| 6 | 1 min | Testes, limitações e encerramento |

---

## 1. O problema e a solução (1 min)

- A universidade quer informatizar as matrículas: a secretaria monta o currículo, os alunos se matriculam no período e a cobrança é notificada.
- Regras centrais: **4 obrigatórias + 2 optativas**, **60 vagas**, **mínimo de 3 alunos** para a turma acontecer.
- Stack: HTML, CSS, JavaScript (ES Modules) e Bootstrap 5, com **Supabase** (PostgreSQL + Auth) no lugar de um back-end próprio.
- Abrir o [README](../README.md) no GitHub e mostrar a logo, as funcionalidades e a pasta `docs/modelos/` com **v1, v2 e v3**.

## 2. Modelo de Análise — v1 (2 min)

Abrir [modelos/v1](./modelos/v1/README.md).

- **Casos de uso:** 5 atores, incluindo o Sistema de Cobranças externo; 14 casos de uso; generalização de atores para o login.
- **Histórias de usuário:** HU01–HU14 com critérios de aceitação verificáveis (também no README, como pede o enunciado).
- **Interpretações do enunciado** registradas em [decisoes.md](./decisoes.md): "4 + 2" lido como tipo da disciplina; currículo = conjunto de ofertas.

## 3. Projeto Estrutural — v2 (2 min)

Abrir [modelos/v2](./modelos/v2/README.md) e a seção "O que mudou".

- **Diagrama de classes** com a tabela **método → código**: cada método se divide em regra (`models/`), dados (`services/`) e garantia no banco (trigger, função ou RLS).
- **Decisão de arquitetura mais importante:** a chave pública do Supabase fica no navegador, então as regras críticas foram para o **banco** (triggers e RLS). O JavaScript repete as regras só para mostrar mensagens claras.
- **Exemplo concreto de mudança v1 → v2:** a notificação de cobrança passou a ser criada pela função `confirmar_inscricao()` do banco, porque, montada no navegador, o aluno poderia alterar o que vai para a cobrança.
- Mostrar a estrutura de pastas: `assets/js/` espelha o diagrama de pacotes.

## 4. Demonstração ao vivo (6 min)

### Preparação (antes da apresentação)

1. **Semestre de demonstração:** crie o **2027/2** com o período de matrículas cobrindo o dia da apresentação (use **Editar** se precisar ajustar as datas). Monte o currículo com ES101–ES105 e ES201–ES203, mas **deixe-o em planejamento**.
2. **Contas:** secretaria, professor e 3 alunos de Engenharia de Software, todos aprovados.
3. **Matrículas prévias, para economizar tempo:** depois de abrir o 2027/2 (passo 2 abaixo), deixe 2 alunos já matriculados na ES101.
4. **Navegador:** uma janela normal (secretaria) e uma anônima (aluno/professor), já logadas.
5. **Prints de reserva:** tenha os prints do README à mão caso a internet falhe.

### Roteiro

| # | Quem | Ação | O que destacar |
|---|------|------|----------------|
| 1 | Secretaria | **Usuários**: mostrar as abas e o formulário de aprovação | HU03; curso e RA obrigatórios só para aluno |
| 2 | Secretaria | **Semestres e currículo**: abrir as matrículas do 2027/2 | HU07; o currículo trava depois de aberto |
| 3 | Aluno 3 | **Matrícula**: matricular na ES101 e em mais 3 obrigatórias | Contador `4 / 4`; vagas `57 / 60` |
| 4 | Aluno 3 | Mostrar a 5ª obrigatória bloqueada | RN01, com o motivo embaixo do botão |
| 5 | Aluno 3 | **Confirmar inscrição**; depois cancelar uma e mostrar o aviso | HU11; a confirmação fica desatualizada |
| 6 | Professor | **Minhas turmas** | HU13; a ES101 com 3 alunos; avisos nas turmas fracas |
| 7 | Secretaria | **Encerrar período**: mostrar a prévia e confirmar | HU08; aviso de encerramento antecipado; uma única transação |
| 8 | Aluno 3 | Ver o semestre encerrado | Efetivada / Não efetivada |
| 9 | Secretaria | **Cobranças** | HU14; a notificação montada pelo banco |

**Se sobrar tempo**, mostre que a regra está no banco. Como o Aluno 3 (já com 4 obrigatórias), abra o console do navegador (F12) e tente matricular na 5ª direto pela API. Troque `ID` pelo número que aparece no atributo `data-id` do botão **Matricular** da ES105 (inspecione o botão). O banco recusa com "Limite de 4 disciplinas obrigatórias atingido.", mesmo com a interface burlada.

```js
const { supabase } = await import('./assets/js/api/supabase.js');
await supabase.from('matriculas').insert({ oferta_id: ID });
```

## 5. Modelo × código e a evolução até a v3 (3 min)

Abrir [modelos/v3](./modelos/v3/README.md).

- **Conferência automática** feita na revisão final:
  - as 69 referências da tabela método → código existem no código e no `schema.sql`;
  - o diagrama de pacotes tem exatamente as **12 dependências reais**, extraídas dos `import` de todos os módulos.
- **O que a conferência encontrou** (vale mostrar, porque é a atualização dos modelos em ação):
  - `controllers → utils` existia desde a v2 e **não estava desenhada** (erro corrigido na v3);
  - `services → utils` e `auth → utils` **deixaram de existir** quando os stubs foram implementados;
  - `auth → models` **surgiu** porque a guarda passou a usar a regra de `Usuario` em vez de repeti-la.
- **Mudanças por pedido ou por teste real:** correção de nomes pela secretaria (D13); regra de troca de papel com vínculos (D14); avisos de confirmação desatualizada e de turma cancelada (D16, D21).
- O histórico completo, com a versão de cada mudança, está em [decisoes.md](./decisoes.md#mudanças-durante-o-desenvolvimento).

## 6. Testes, limitações e encerramento (1 min)

- **Testes automatizados no repositório:**
  - 30 testes unitários das regras (`npm test`);
  - 67 verificações do banco (`supabase/testes/`).
- **Durante o desenvolvimento:** testes de tela em navegador automatizado, com o Supabase simulado. Depois, os fluxos principais foram conferidos no Supabase real. O [roteiro de testes](./roteiro-de-testes.md) cobre as 14 histórias.
- **Limitações assumidas:**
  - o sistema de cobranças é simulado por uma tabela;
  - não há deploy, a execução é local (D05);
  - um encerramento de período não pode ser desfeito pela tela.
- Fechar mostrando a tabela de versões em [docs/README.md](./README.md).

---

## Perguntas prováveis

| Pergunta | Resposta curta |
|----------|----------------|
| Por que as regras estão duplicadas no JS e no banco? | No JS para a mensagem e a usabilidade; no banco porque a chave pública fica no navegador e qualquer usuário logado poderia chamar a API direto. |
| Por que não há classes no código? | Decisão mantida desde o Lab 02: cada classe é uma tabela + um módulo de regras. A tabela método → código mostra onde está cada método. |
| Como garantem que dois alunos não pegam a última vaga? | O trigger trava a linha da oferta (`for update`) antes de contar as vagas, então as matrículas concorrentes ficam em fila. |
| O que acontece com uma turma de 2 alunos? | No encerramento, ela fica cancelada e as matrículas ficam "não efetivadas" (RN04). |
| Por que a confirmação de inscrição é separada da matrícula? | O enunciado diz que a cobrança é notificada após a inscrição no semestre; assim o aluno monta a grade e confirma uma vez (I04). |
