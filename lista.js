import {livros} from './bd.js'
import {ConstruirHTML} from './construir/construirCard.js';

document.addEventListener("DOMContentLoaded", () => {
    alert("Bem-vindo à Minha Lista de desejos online! Explore as suas opções e encontre meu próximo livro favorito.");
    alert("Aviso: Prefencia pelos box, caso seja saga. Por favor, verifique antes de presentear. JAMAIS presentei com um livro do meio da saga se o primeiro ainda estiver disponivel.");
    alert("Dica: Os textos em vermelhos representam que são de sagas.")
    alert("Observação: Alguns livros podem estar indisponíveis devido a já terem presenteado, corra para não perder a sua oportunidade.");
    alert("Dica: Se estiver em dúvida sobre qual livro escolher, sinta-se à vontade para entrar em contato comigo para sugestões personalizadas!");
    alert("A opção de busca ainda está em desenvolvimento, mas em breve estará disponível para facilitar sua navegação, patrocine com um livro para aumentar a moral e velocidade do desenvolvimento.");
    
});


// mudança aqui: ordernar livros por título antes de construir os cards
livros.sort((a, b) => a.genero[0].localeCompare(b.genero[0]));

const catalogo = document.querySelector('.catalogo');
livros.forEach(livro => {
    const {titulo, autor, genero, capa, link, status} = livro;
    const card = ConstruirHTML(titulo, autor, genero, capa, link, status);
    
    catalogo.appendChild(card);
})

