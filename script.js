let todosOsPdfs = [];

document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
});

function carregarDados() {
    fetch('data/database.json')
        .then(response => {
            if (!response.ok) throw new Error('Não foi possível ler o database.json');
            return response.json();
        })
        .then(data => {
            todosOsPdfs = data;
            montarSidebarCategorias(data);
            montarSidebarEventos(data);
            montarBotoesCategorias(data);
            montarBotoesEventos(data);
            exibirPdfs(data, "Todos os Documentos");
        })
        .catch(error => {
            console.error(error);
            document.getElementById('biblioteca-container').innerHTML = 
                `<p style="color: red;">Erro ao carregar o banco de dados. Verifique o arquivo <b>data/database.json</b>.</p>`;
        });
}

function alternarAba(aba) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(panel => panel.classList.remove('active'));

    if (aba === 'categorias') {
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
        document.getElementById('painel-categorias').classList.add('active');
    } else {
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
        document.getElementById('painel-eventos').classList.add('active');
    }
}

// Renderiza itens de Categoria no Menu Lateral
function montarSidebarCategorias(pdfs) {
    const container = document.getElementById('sidebar-categorias');
    if (!container) return;

    const vistas = new Set();
    let html = '';

    pdfs.forEach(pdf => {
        if (!vistas.has(pdf.categoria)) {
            vistas.add(pdf.categoria);
            html += `
                <a class="nav-item item-filtro" onclick="filtrarPorCategoria('${pdf.categoria}')">
                    <i class="fa-solid ${pdf.icone || 'fa-file-medical'}"></i>
                    <span>${pdf.categoriaNome}</span>
                </a>
            `;
        }
    });

    container.innerHTML = html;
}

// Renderiza itens de Eventos no Menu Lateral
function montarSidebarEventos(pdfs) {
    const container = document.getElementById('sidebar-eventos');
    if (!container) return;

    const eventos = [
        { key: 'CIC', nome: 'CIC - Iniciação Científica', icone: 'fa-microscope' },
        { key: 'CEC', nome: 'CEC - Extensão e Cultura', icone: 'fa-people-group' },
        { key: 'CEG', nome: 'CEG - Ensino de Graduação', icone: 'fa-graduation-cap' }
    ];

    let html = '';
    eventos.forEach(ev => {
        html += `
            <a class="nav-item item-filtro" onclick="filtrarPorEvento('${ev.key}')">
                <i class="fa-solid ${ev.icone}"></i>
                <span>${ev.nome}</span>
            </a>
        `;
    });

    container.innerHTML = html;
}

function montarBotoesCategorias(pdfs) {
    const container = document.getElementById('container-botoes-categorias');
    if (!container) return;

    let html = `
        <div class="category-card" onclick="filtrarGeral('todos')">
            <i class="fa-solid fa-border-all"></i>
            <span>Todas as Categorias</span>
        </div>
    `;

    const vistas = new Set();
    pdfs.forEach(pdf => {
        if (!vistas.has(pdf.categoria)) {
            vistas.add(pdf.categoria);
            html += `
                <div class="category-card" onclick="filtrarPorCategoria('${pdf.categoria}')">
                    <i class="fa-solid ${pdf.icone || 'fa-file-medical'}"></i>
                    <span>${pdf.categoriaNome}</span>
                </div>
            `;
        }
    });

    container.innerHTML = html;
}

function montarBotoesEventos(pdfs) {
    const container = document.getElementById('container-botoes-eventos');
    if (!container) return;

    const eventos = [
        { key: 'CIC', nome: 'CIC - Iniciação Científica', icone: 'fa-microscope' },
        { key: 'CEC', nome: 'CEC - Extensão e Cultura', icone: 'fa-people-group' },
        { key: 'CEG', nome: 'CEG - Ensino de Graduação', icone: 'fa-graduation-cap' }
    ];

    let html = `
        <div class="category-card" onclick="filtrarGeral('todos')">
            <i class="fa-solid fa-border-all"></i>
            <span>Todos os Eventos</span>
        </div>
    `;

    eventos.forEach(ev => {
        html += `
            <div class="category-card" onclick="filtrarPorEvento('${ev.key}')">
                <i class="fa-solid ${ev.icone}"></i>
                <span>${ev.nome}</span>
            </div>
        `;
    });

    container.innerHTML = html;
}

function marcarItemAtivo(elemento) {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    if (elemento) elemento.classList.add('active');
}

function filtrarGeral(tipo) {
    if (tipo === 'todos') {
        marcarItemAtivo(document.getElementById('btn-inicio'));
        exibirPdfs(todosOsPdfs, "Todos os Documentos");
    }
}

function filtrarPorCategoria(categoriaKey) {
    const filtrados = todosOsPdfs.filter(p => p.categoria === categoriaKey);
    const titulo = filtrados.length > 0 ? filtrados[0].categoriaNome : categoriaKey;
    exibirPdfs(filtrados, `Categoria: ${titulo}`);
}

function filtrarPorEvento(eventoKey) {
    const filtrados = todosOsPdfs.filter(p => p.evento === eventoKey);
    const titulo = filtrados.length > 0 ? filtrados[0].eventoNome : eventoKey;
    exibirPdfs(filtrados, `Evento: ${titulo}`);
}

function exibirPdfs(pdfs, tituloSecao) {
    const container = document.getElementById('biblioteca-container');
    const tituloEl = document.getElementById('secao-titulo');

    if (tituloEl) tituloEl.innerText = tituloSecao;
    if (!container) return;

    container.innerHTML = "";

    if (!pdfs || pdfs.length === 0) {
        container.innerHTML = "<p>Nenhum documento encontrado para este filtro.</p>";
        return;
    }

    pdfs.forEach(pdf => {
    const card = document.createElement('div');
    card.className = 'pdf-card';

    card.innerHTML = `
        <div>
            <h4>${pdf.titulo}</h4>
            <div class="autor-desc">${pdf.descricao}</div>
        </div>
        <a href="${pdf.arquivo}" target="_blank" rel="noopener noreferrer" class="btn-ler">
            <i class="fa-solid fa-file-pdf"></i> Abrir PDF
        </a>
    `;

    container.appendChild(card);
});
}