/**
 * Pacote components: barra de navegação das páginas internas.
 * Os links mudam conforme o papel do usuário.
 */
import { escapar } from '../utils/dom.js';
import { rotulo } from '../utils/formatar.js';

const LINKS = {
    aluno: [
        { pagina: 'aluno', href: 'aluno.html', texto: 'Matrícula', icone: 'bi-journal-check' },
    ],
    professor: [
        { pagina: 'professor', href: 'professor.html', texto: 'Minhas turmas', icone: 'bi-people' },
    ],
    secretaria: [
        { pagina: 'usuarios', href: 'secretaria-usuarios.html', texto: 'Usuários', icone: 'bi-person-check' },
        { pagina: 'cursos', href: 'secretaria-cursos.html', texto: 'Cursos', icone: 'bi-mortarboard' },
        { pagina: 'disciplinas', href: 'secretaria-disciplinas.html', texto: 'Disciplinas', icone: 'bi-book' },
        { pagina: 'semestres', href: 'secretaria-semestres.html', texto: 'Semestres e currículo', icone: 'bi-calendar3' },
        { pagina: 'cobrancas', href: 'secretaria-cobrancas.html', texto: 'Cobranças', icone: 'bi-receipt' },
    ],
};

/**
 * Desenha a navbar dentro do container.
 * @param {HTMLElement} container
 * @param {{ papel: string, nome?: string, paginaAtiva: string, aoSair?: () => void }} opcoes
 */
export function renderizarNavbar(container, { papel, nome = '', paginaAtiva, aoSair }) {
    const itens = (LINKS[papel] ?? []).map((link) => `
        <li class="nav-item">
            <a class="nav-link ${link.pagina === paginaAtiva ? 'active' : ''}"
               ${link.pagina === paginaAtiva ? 'aria-current="page"' : ''} href="${link.href}">
                <i class="bi ${link.icone} me-1" aria-hidden="true"></i>${link.texto}
            </a>
        </li>`).join('');

    container.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-marinho shadow-sm">
            <div class="container">
                <a class="navbar-brand d-flex align-items-center gap-2" href="#">
                    <img src="../assets/img/logo.svg" alt="" width="32" height="32">
                    <span>Sistema de Matrículas</span>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#menu-principal" aria-controls="menu-principal"
                        aria-expanded="false" aria-label="Abrir menu">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="menu-principal">
                    <ul class="navbar-nav me-auto">${itens}</ul>
                    <div class="d-flex align-items-center gap-3">
                        <span class="navbar-text small">
                            <i class="bi bi-person-circle me-1" aria-hidden="true"></i>${escapar(nome || rotulo(papel))}
                        </span>
                        <button class="btn btn-outline-light btn-sm" type="button" id="botao-sair">
                            <i class="bi bi-box-arrow-right me-1" aria-hidden="true"></i>Sair
                        </button>
                    </div>
                </div>
            </div>
        </nav>`;

    if (aoSair) container.querySelector('#botao-sair').addEventListener('click', aoSair);
}
