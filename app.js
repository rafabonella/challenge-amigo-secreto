let amigos = [];

function adicionarAmigo() {
    let nomeAmigo = document.querySelector('input').value;

    if(nomeAmigo==''){
        alert('Por favor, insira um nome.');
        return;
    }

    if (amigos.includes(nomeAmigo)) {
        alert("Este nome já foi adicionado. Por favor, insira um nome diferente.");
        limparCampo();
        return;
    }

    amigos.push(nomeAmigo);
    atualizarListaAmigos();
    limparCampo();
}

function limparCampo(){
    nomeAmigo = document.querySelector('input');
    nomeAmigo.value = '';
}

function atualizarListaAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        lista.append(item);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Por favor, adicione amigos à lista antes de sortear!");
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceSorteado];

    let textoResultado = document.getElementById('resultado');
    textoResultado.innerHTML = `O amigo sorteado é: ${amigoSorteado}`;
}