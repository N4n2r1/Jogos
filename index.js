const divLista = document.getElementById("lista");
const nome = document.getElementById("nome");
const img = document.getElementById("urlimg");
const yt = document.getElementById("musicayt");

let desenhos = []; 
let urls = [];
let music = [];

function contar() {
    const qtde = desenhos.length;
    alert(`👾 SYSTEM INFO: Você tem ${qtde} jogo(s) cadastrado(s) no seu fliperama!`);
}

function verif() {
    const busca = prompt("🕹️ PLAYER 1, insira o nome do jogo para buscar no sistema:");
    if (!busca) return;
    
    const existe = desenhos.some(jogo => jogo.toLowerCase() === busca.toLowerCase());
  
    if (existe) {
        alert(`✅ STATUS OK: O jogo [${busca.toUpperCase()}] está carregado na memória!`);
    } else {
        alert(`❌ ERROR 404: O jogo [${busca.toUpperCase()}] não foi encontrado no cartucho.`);
    }
}

function addfim() {
    // Usando as variáveis corretas que você declarou no topo
    desenhos.push(nome.value);
    urls.push(img.value); 
    music.push(yt.value);

    // Limpando os inputs
    nome.value = "";
    img.value = "";
    yt.value = "";

    mostrarDesenhaNaPagina();
    salvarLocalStorage(); // Salva a alteração
}

function addcom() {
    // Para adicionar no começo, usamos unshift em vez de push
    desenhos.unshift(nome.value);
    urls.unshift(img.value);
    music.unshift(yt.value);

    nome.value = "";
    img.value = "";
    yt.value = "";

    mostrarDesenhaNaPagina();
    salvarLocalStorage(); // Faltava salvar aqui
}

function deletarfim() {
    if (desenhos.length === 0) {
        alert("⚠️ WARNING: O fliperama já está vazio!");
        return;
    }
    desenhos.pop();
    urls.pop();
    music.pop();
    mostrarDesenhaNaPagina();
    salvarLocalStorage(); // Atualiza o storage após deletar
}

function deletarcom() {
    if (desenhos.length === 0) {
        alert("⚠️ WARNING: O fliperama já está vazio!");
        return;
    }
    desenhos.shift();
    urls.shift();
    music.shift();
    mostrarDesenhaNaPagina();
    salvarLocalStorage(); // Atualiza o storage após deletar
}

const p = document.getElementById('mensagem');

function mostraEscondeMensagem() {
    if (desenhos.length > 0) {
        p.style.display = 'none';
        divLista.style.display = 'flex';
    } else {
        p.style.display = 'block';
        divLista.style.display = 'none';
        p.textContent = "INSERT COIN... (Nenhum jogo na lista)"; 
    }
}

function salvarLocalStorage() {
    window.localStorage.setItem('desenhos', JSON.stringify(desenhos));
    window.localStorage.setItem('urls', JSON.stringify(urls)); // Corrigido de widow para window
    window.localStorage.setItem('music', JSON.stringify(music));    
}

function recarregarLocalStorage() {
    if (window.localStorage.getItem('desenhos')){
        // O "|| []" no final garante que, se der erro e voltar null, ele cria uma lista vazia no lugar!
        desenhos = JSON.parse(window.localStorage.getItem('desenhos')) || [];
        urls = JSON.parse(window.localStorage.getItem('urls')) || []; 
        music = JSON.parse(window.localStorage.getItem('music')) || [];
    }
}

function mostrarDesenhaNaPagina() {
    divLista.style.display = 'flex';
    divLista.innerHTML = "";
    
    if (desenhos.length === 0) {
        mostraEscondeMensagem();
        return;
    }
    
    p.style.display = 'none';
    
    for (let i = 0; i < desenhos.length; i++) {
        const desenho = desenhos[i];
        const url = urls[i];
        const musica_URL = music[i];

        const div = document.createElement('div');
        div.classList.add('item'); 
        
        const h3 = document.createElement('h3');
        h3.textContent = desenho;

        const image = document.createElement('img');
        image.setAttribute('src', url || 'https://via.placeholder.com/200x150/000000/39ff14?text=NO+SIGNAL');
        image.title = 'PRESS START: Clique para ouvir a música!'; 

        image.addEventListener('click', () => {
            if(musica_URL) {
                window.open(musica_URL, '_blank');
            } else {
                alert("🔇 AUDIO MISSING: Nenhuma trilha sonora cadastrada para este jogo.");
            }
        });

        div.appendChild(h3);
        div.appendChild(image);
        divLista.appendChild(div);
    }
}

// Inicialização correta:
recarregarLocalStorage(); // 1. Pega os dados salvos
mostrarDesenhaNaPagina(); // 2. Desenha na tela (ou mostra a mensagem de erro se estiver vazio)