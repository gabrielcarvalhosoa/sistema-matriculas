"""Testa supabase/schema.sql num PostgreSQL local que imita o Supabase.
Cada chamada roda numa transação própria, como uma requisição da API."""
import subprocess, sys, uuid

import os
SCHEMA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'supabase', 'schema.sql')
PSQL = ['psql', '-h', '/tmp/pgrun', '-U', 'postgres', '-X', '-q', '-tA', '-v', 'ON_ERROR_STOP=1']
falhas = 0
total = 0


def sql(cmd, como=None):
    if como:
        cmd = (f"begin; set local role authenticated; "
               f"select set_config('request.jwt.claim.sub', '{como}', true) \\g /dev/null\n"
               f"{cmd}; commit;")
    r = subprocess.run(PSQL + ['-c', cmd] if not como else PSQL, input=None if not como else cmd,
                       capture_output=True, text=True)
    return r.returncode == 0, (r.stdout.strip() if r.returncode == 0 else r.stderr.strip())


def espera_ok(nome, cmd, como=None, igual=None):
    global falhas, total
    total += 1
    ok, out = sql(cmd, como)
    passou = ok and (igual is None or out == str(igual))
    print(('  ✅ ' if passou else '  ❌ ') + nome + ('' if passou else f'  → {out!r} (esperado {igual!r})'))
    falhas += not passou
    return out


def espera_erro(nome, cmd, como=None, contem=''):
    global falhas, total
    total += 1
    ok, out = sql(cmd, como)
    passou = (not ok) and contem.lower() in out.lower()
    msg = out.split('ERROR:')[-1].split('\n')[0].strip() if not ok else 'executou sem erro'
    print(('  ✅ ' if passou else '  ❌ ') + nome + f'  → {msg}')
    falhas += not passou


def rodar_schema():
    r = subprocess.run(PSQL + ['-f', SCHEMA], capture_output=True, text=True)
    return r.returncode == 0, r.stderr.strip()


def criar_usuario(nome, email):
    uid = str(uuid.uuid4())
    sql(f"insert into auth.users (id, email, raw_user_meta_data) values ('{uid}', '{email}', '{{\"nome\": \"{nome}\"}}')")
    return uid


sql('delete from auth.users')
print('\n1. Instalação')
ok, err = rodar_schema()
print(('  ✅ ' if ok else '  ❌ ') + 'schema.sql roda do zero' + ('' if ok else f'  → {err}'))
ok2, err2 = rodar_schema()
print(('  ✅ ' if ok2 else '  ❌ ') + 'schema.sql roda pela segunda vez' + ('' if ok2 else f'  → {err2}'))
falhas += (not ok) + (not ok2); total += 2
if not ok:
    sys.exit(1)
espera_ok('dados de exemplo: 2 cursos, 16 disciplinas, 1 semestre',
          "select (select count(*) from cursos)||','||(select count(*) from disciplinas)||','||(select count(*) from semestres)", igual='2,16,1')

print('\n2. Cadastro e aprovação (HU01, HU03, D02, D04)')
S = criar_usuario('Secretaria', 'secretaria@teste.com')
P1 = criar_usuario('Prof. Ana', 'ana@teste.com')
P2 = criar_usuario('Prof. Bruno', 'bruno@teste.com')
A = [criar_usuario(f'Aluno {i}', f'aluno{i}@teste.com') for i in range(1, 5)]
A5 = criar_usuario('Aluno CC', 'alunocc@teste.com')
X = criar_usuario('Pendente', 'pendente@teste.com')
espera_ok('cadastro cria perfil pendente automaticamente', f"select status||'/'||nome from perfis where id='{X}'", igual='pendente/Pendente')
espera_ok('comando da primeira secretaria funciona no SQL Editor',
          "update perfis set papel='secretaria', status='aprovado' where email='secretaria@teste.com' returning status", igual='aprovado')
espera_ok('pendente vê o próprio perfil', 'select count(*) from perfis', como=X, igual=1)
espera_ok('pendente NÃO vê cursos (RN08)', 'select count(*) from cursos', como=X, igual=0)
espera_ok('usuário não pode se autopromover (0 linhas)', f"update perfis set papel='secretaria', status='aprovado' where id='{X}' returning 1", como=X, igual='')
espera_ok('...e o perfil continua pendente', f"select status from perfis where id='{X}'", igual='pendente')
espera_erro('visitante (anon) não lê nada', 'set role anon; select * from cursos', contem='permission denied')
espera_ok('secretaria aprova professor', f"update perfis set papel='professor', status='aprovado' where id in ('{P1}','{P2}') returning 1", como=S, igual='1\n1')
espera_erro('aluno aprovado sem curso/RA é recusado', f"update perfis set papel='aluno', status='aprovado' where id='{A[0]}'", como=S, contem='aluno_aprovado_tem_curso_e_ra')
for i, a in enumerate(A, 1):
    sql(f"update perfis set papel='aluno', status='aprovado', curso_id=1, ra='ES{i:04d}' where id='{a}'", como=S)
sql(f"update perfis set papel='aluno', status='aprovado', curso_id=2, ra='CC0001' where id='{A5}'", como=S)
espera_ok('secretaria aprova 5 alunos', "select count(*) from perfis where papel='aluno' and status='aprovado'", como=S, igual=5)
espera_ok('curso e RA são apagados se o papel não for aluno',
          f"update perfis set curso_id=1, ra='X' where id='{P2}' returning coalesce(ra,'nulo')", como=S, igual='nulo')

print('\n3. Currículo e período (HU06, HU07, RN10)')
espera_erro('oferta com "professor" que é aluno é recusada',
            f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, 1, '{A[0]}')", como=S, contem='professor aprovado')
for d in range(1, 9):
    sql(f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, {d}, '{P1}')", como=S)
sql(f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, 9, '{P2}')", como=S)
espera_ok('secretaria cria 9 ofertas', 'select count(*) from ofertas', como=S, igual=9)
_, mapa = sql("select d.id||'='||o.id from ofertas o join disciplinas d on d.id=o.disciplina_id")
O = {int(k): int(v) for k, v in (l.split('=') for l in mapa.splitlines())}  # disciplina -> oferta
espera_erro('mesma disciplina duas vezes no semestre (RN10)',
            f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, 1, '{P2}')", como=S, contem='uma_oferta_por_disciplina')
espera_erro('aluno não cria ofertas', f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, 10, '{P1}')", como=A[0], contem='row-level security')
espera_erro('matrícula com semestre em planejamento (RN02)', f'insert into matriculas (oferta_id) values ({O[1]})', como=A[0], contem='Fora do período')
espera_erro('semestre sem ofertas não abre', "insert into semestres (identificador, inicio_matriculas, fim_matriculas) values ('2027/2', current_date, current_date+5); update semestres set status='matriculas_abertas' where identificador='2027/2'", como=S, contem='não tem ofertas')
espera_ok('secretaria abre o período', "update semestres set status='matriculas_abertas' where id=1 returning status", como=S, igual='matriculas_abertas')
espera_erro('currículo não muda com período aberto', f"insert into ofertas (semestre_id, disciplina_id, professor_id) values (1, 10, '{P1}')", como=S, contem='planejamento')
espera_erro('secretaria não encerra por update direto', "update semestres set status='encerrado' where id=1", como=S, contem='Transição de semestre inválida')
espera_erro('secretaria não muda status de oferta à mão', f"update ofertas set status='ativa' where id={O[1]}", como=S, contem='controlado pelo sistema')

print('\n4. Matrícula do aluno (HU09, RN01, RN03, RN05, RN06)')
for d in range(1, 5):
    sql(f'insert into matriculas (oferta_id) values ({O[d]})', como=A[0])
espera_ok('aluno se matricula em 4 obrigatórias', 'select count(*) from matriculas', como=A[0], igual=4)
espera_erro('5ª obrigatória é bloqueada (RN01)', f'insert into matriculas (oferta_id) values ({O[5]})', como=A[0], contem='Limite de 4')
sql(f'insert into matriculas (oferta_id) values ({O[6]})', como=A[0]); sql(f'insert into matriculas (oferta_id) values ({O[7]})', como=A[0])
espera_erro('3ª optativa é bloqueada (RN01)', f'insert into matriculas (oferta_id) values ({O[8]})', como=A[0], contem='Limite de 2')
espera_erro('matrícula duplicada (RN06)', f'insert into matriculas (oferta_id) values ({O[1]})', como=A[0], contem='já está matriculado')
espera_erro('aluno de outro curso (RN05)', f'insert into matriculas (oferta_id) values ({O[1]})', como=A5, contem='não pertence ao curso')
espera_erro('aluno não matricula outra pessoa', f"insert into matriculas (aluno_id, oferta_id) values ('{A[1]}', {O[1]})", como=A[0], contem='permission denied')
espera_erro('professor não se matricula', f'insert into matriculas (oferta_id) values ({O[1]})', como=P1, contem='Apenas alunos')
espera_ok('aluno não vê matrículas dos colegas', 'select count(*) from matriculas', como=A[1], igual=0)
espera_ok('...mas vê o total de inscritos por oferta', f'select inscritos from inscritos_por_oferta(1) where oferta_id={O[1]}', como=A[1], igual=1)
for a in A[1:3]:
    sql(f'insert into matriculas (oferta_id) values ({O[1]})', como=a)
sql(f'insert into matriculas (oferta_id) values ({O[2]})', como=A[1])

print('\n5. Cancelamento (HU10)')
espera_ok('aluno cancela a própria matrícula', f"update matriculas set status='cancelada' where oferta_id={O[7]} returning status", como=A[0], igual='cancelada')
espera_ok('aluno não altera matrícula alheia (0 linhas)', f"update matriculas set status='cancelada' where aluno_id='{A[1]}' returning 1", como=A[0], igual='')
espera_erro('aluno não se "efetiva" sozinho', f"update matriculas set status='efetivada' where oferta_id={O[1]}", como=A[0], contem='Transição de matrícula inválida')
espera_ok('pode se matricular de novo depois de cancelar', f'insert into matriculas (oferta_id) values ({O[7]}) returning status', como=A[0], igual='ativa')

print('\n6. Lotação com 60 vagas (RN03)')
extras = []
for i in range(60):
    uid = str(uuid.uuid4()); extras.append(uid)
    sql(f"insert into auth.users (id, email) values ('{uid}', 'extra{i}@teste.com'); "
        f"update perfis set papel='aluno', status='aprovado', curso_id=1, ra='EX{i:03d}' where id='{uid}'")
for uid in extras[:59]:
    sql(f"insert into matriculas (aluno_id, oferta_id) values ('{uid}', {O[5]})")
espera_ok('59 inscritos: oferta continua aberta', f'select status from ofertas where id={O[5]}', igual='aberta')
espera_ok('60º inscrito pelo próprio aluno', f'insert into matriculas (oferta_id) values ({O[5]}) returning status', como=extras[59], igual='ativa')
espera_ok('com 60 inscritos a oferta fica lotada', f'select status from ofertas where id={O[5]}', igual='lotada')
espera_erro('61º é bloqueado', f'insert into matriculas (oferta_id) values ({O[5]})', como=A[3], contem='Não há vagas')
sql(f"update matriculas set status='cancelada' where oferta_id={O[5]}", como=extras[0])
espera_ok('cancelamento libera a vaga: oferta volta a aberta', f'select status from ofertas where id={O[5]}', igual='aberta')

print('\n7. Confirmação e cobrança (HU11, HU14, RN07)')
espera_ok('aluno confirma inscrição: notificação com 6 disciplinas',
          'select jsonb_array_length(itens) from confirmar_inscricao(1)', como=A[0], igual=6)
espera_erro('aluno sem matrículas não confirma', 'select * from confirmar_inscricao(1)', como=A[3], contem='Não há matrículas ativas')
espera_erro('secretaria não confirma por aluno', 'select * from confirmar_inscricao(1)', como=S, contem='Apenas alunos')
espera_erro('ninguém insere notificação direto', f"insert into notificacoes_cobranca (aluno_id, semestre_id, itens) values ('{A[0]}', 1, '[]')", como=A[0], contem='permission denied')
espera_ok('aluno vê só as próprias notificações', 'select count(*) from notificacoes_cobranca', como=A[1], igual=0)
espera_ok('secretaria vê todas as notificações', 'select count(*) from notificacoes_cobranca', como=S, igual=1)

print('\n8. Consulta do professor (HU13, RN09)')
espera_ok('professor vê os alunos das suas ofertas', "select count(*) from perfis where papel='aluno'", como=P1, igual=62)  # 59 extras ativos + alunos 1-3 (aluno 4 não se matriculou; extra 0 cancelou)
espera_ok('outro professor não vê esses alunos', "select count(*) from perfis where papel='aluno'", como=P2, igual=0)
espera_ok('aluno vê nomes dos professores', "select count(*) from perfis where papel='professor'", como=A[0], igual=2)
espera_ok('aluno não vê outros alunos', "select count(*) from perfis where papel='aluno'", como=A[0], igual=1)

print('\n8b. Troca de papel com vínculos (migração 001)')
espera_erro('professor que leciona não vira aluno', f"update perfis set papel='aluno', curso_id=1, ra='ZZ1' where id='{P1}'", como=S, contem='leciona ofertas')
espera_erro('aluno com matrículas não vira professor', f"update perfis set papel='professor' where id='{A[0]}'", como=S, contem='tem matrículas')
P3 = criar_usuario('Prof. Carla', 'carla@teste.com')
sql(f"update perfis set papel='professor', status='aprovado' where id='{P3}'", como=S)
espera_ok('professor sem ofertas pode mudar de papel', f"update perfis set papel='aluno', curso_id=1, ra='ZZ2' where id='{P3}' returning papel", como=S, igual='aluno')

print('\n9. Encerramento (HU08, RN04)')
espera_erro('aluno não encerra o período', 'select * from encerrar_periodo(1)', como=A[0], contem='Apenas a secretaria')
espera_ok('secretaria encerra: oferta 1 (3 alunos) fica ativa',
          f'select status_final from encerrar_periodo(1) where oferta_id={O[1]}', como=S, igual='ativa')
espera_ok('oferta 2 (2 alunos) foi cancelada', f'select status from ofertas where id={O[2]}', igual='cancelada')
espera_ok('oferta 5 (59 alunos) ficou ativa', f'select status from ofertas where id={O[5]}', igual='ativa')
espera_ok('matrículas da oferta 1 efetivadas', f"select count(*) from matriculas where oferta_id={O[1]} and status='efetivada'", igual=3)
espera_ok('matrículas da oferta 2 não efetivadas', f"select count(*) from matriculas where oferta_id={O[2]} and status='nao_efetivada'", igual=2)
espera_ok('semestre encerrado', 'select status from semestres where id=1', igual='encerrado')
espera_erro('não cancela depois do encerramento', f"update matriculas set status='cancelada' where oferta_id={O[1]}", como=A[0], contem='Transição de matrícula inválida')
espera_erro('não encerra duas vezes', 'select * from encerrar_periodo(1)', como=S, contem='não está com matrículas abertas')
espera_ok('professor ainda vê alunos efetivados', "select count(*) from perfis where papel='aluno'", como=P1, igual=62)  # 59 extras ativos + alunos 1-3 (aluno 4 não se matriculou; extra 0 cancelou)

print('\n10. Reinstalação com contas existentes')
ok3, err3 = rodar_schema()
total += 1; falhas += not ok3
print(('  ✅ ' if ok3 else '  ❌ ') + 'schema.sql roda de novo com usuários cadastrados' + ('' if ok3 else f'  → {err3}'))
espera_ok('perfis recriados como pendentes', "select count(*) from perfis where status='pendente'", igual=len(extras) + 10)

print(f'\nResultado: {total - falhas}/{total} testes passaram')
sys.exit(1 if falhas else 0)
