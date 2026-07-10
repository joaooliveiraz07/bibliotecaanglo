// Cadastro de livros (Você pode adicionar, remover ou alterar os livros aqui)
const livros = [
    { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", genero: "Infantil / Clássico", disponivel: true },
    { titulo: "Dom Casmurro", autor: "Machado de Assis", genero: "Literatura Brasileira", disponivel: true },
    { titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", genero: "Fantasia", disponivel: false },
    { titulo: "O Hobbit", autor: "J.R.R. Tolkien", genero: "Fantasia", disponivel: true },
    { titulo: "Frankenstein", autor: "Mary Shelley", genero: "Terror / Ficção Científica", disponivel: true },
    { titulo: "Turma da Mônica: Lições", autor: "Mauricio de Sousa", genero: "Gibi / Infantil", disponivel: true }
];

const listaLivros = document.getElementById('listaLivros');
const inputBusca = document.getElementById('inputBusca');
const btnBusca = document.getElementById('btnBusca');

// Função para exibir os livros na tela
function exibirLivros(livrosParaExibir) {
    listaLivros.innerHTML = ""; // Limpa a tela antes de exibir

    if (livrosParaExibir.length === 0) {
        listaLivros.innerHTML = "<p>Nenhum livro encontrado com esse termo.</p>";
        return;
    }

    livrosParaExibir.forEach(livro => {
        const card = document.createElement('div');
        card.classList.add('card-livro');

        const statusClasse = livro.disponivel ? 'disponivel' : 'indisponivel';
        const statusTexto = livro.disponivel ? 'Disponível' : 'Emprestado';

        card.innerHTML = `
            <div>
                <h3>${livro.titulo}</h3>
                <p><strong>Autor:</strong> ${livro.autor}</p>
                <p><strong>Gênero:</strong> ${livro.genero}</p>
            </div>
            <span class="status ${statusClasse}">${statusTexto}</span>
        `;
        listaLivros.appendChild(card);
    });
}

// Função de busca
function filtrarLivros() {
    const termoBusca = inputBusca.value.toLowerCase();

    const livrosFiltrados = livros.filter(livro => {
        return livro.titulo.toLowerCase().includes(termoBusca) || 
               livro.autor.toLowerCase().includes(termoBusca) || 
               livro.genero.toLowerCase().includes(termoBusca);
    });

    exibirLivros(livrosFiltrados);
}

// Eventos para buscar ao clicar no botão ou ao digitar (tempo real)
btnBusca.addEventListener('click', filtrarLivros);
inputBusca.addEventListener('keyup', filtrarLivros);

// Inicializa a página mostrando todos os livros
exibirLivros(livros);