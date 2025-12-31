export function ConstruirHTML(titulo, autor, genero, capa, link, status) {
    const card = document.createElement('div');
    card.classList.add('card');

    if (status === "INDISPONÍVEL") {
        card.classList.add("indisponivel");
        const overlay = document.createElement("span");
        overlay.classList.add("overlay");
        overlay.textContent = "INDISPONÍVEL";
        card.appendChild(overlay);
    }
    
    const img = document.createElement('img');
    img.src = capa;
    img.alt = titulo;
    img.classList.add('capa');

    const h2 = document.createElement('h2');
    h2.classList.add('titulo');
    h2.textContent = titulo;

    const pAutor = document.createElement('p');
    pAutor.classList.add('autor');
    pAutor.textContent = `By: ${autor}`;

    const pGenero = document.createElement('p');
    pGenero.classList.add('genero');
    pGenero.textContent = `${genero[0]}; ${genero[1] || ''}`;
    if (genero.length >= 2) {
        pGenero.style.color = 'red';
    }

    const button = document.createElement('button');
    button.classList.add('btn-comprar');
    const a = document.createElement('a');
    a.href = link;
    a.textContent = 'COMPRAR';
    button.appendChild(a);

    card.appendChild(img);
    card.appendChild(h2);
    card.appendChild(pAutor);
    card.appendChild(pGenero);
    card.appendChild(button);

    return card;
}