let lista = document.getElementById('mapa-calor')

// Carregar ao abrir
window.onload = function() {
    let salvos = localStorage.getItem('mapaRoraima')
    if (salvos && lista) {
        lista.innerHTML = salvos
    }
}

function registrar() {
    let bairroElemento = document.getElementById('txtbairro')
    let tipoElemento = document.getElementById('seltipo')
    let obsElemento = document.getElementById('txtobs')

    let bairro = bairroElemento.value
    let tipo = tipoElemento.value
    let obs = obsElemento.value

    if (bairro == "" || tipo == "") {
        alert("⚠️ Por favor, informe o Bairro e o Tipo de Ocorrência!")
        return 
    }

    let card = document.createElement('div')
    card.className = 'alerta'

    if (tipo === 'Fio Partido') {
        card.classList.add('perigo')
    } else if (tipo === 'Transformador') {
        card.classList.add('urgente')
    }

    let dataAtual = new Date()
    let dia = String(dataAtual.getDate()).padStart(2, '0')
    let mes = String(dataAtual.getMonth() + 1).padStart(2, '0') // +1 pois Janeiro é 0
    let ano = dataAtual.getFullYear()
    let hora = dataAtual.toLocaleTimeString()

    let dataFormatada = `${dia}/${mes}/${ano} às ${hora}`

    // Aqui adicionamos o botão de fechar individual (X)
    card.innerHTML = `
        <button class="btn-fechar" onclick="removerCard(this)">X</button>
        <h3 style="margin:0">${bairro}</h3>
        <p style="margin:5px 0"><strong>${tipo}</strong></p>
        <small>${obs || "Sem observações"}</small>
        <hr style="border: 0; border-top: 1px solid #ccc; margin: 10px 0;">
        <div style="text-align: right; font-size:10px; color: #666;">
            <span>Registrado em: ${dataFormatada}</span>
        </div>
    `
    
    lista.prepend(card)
    localStorage.setItem('mapaRoraima', lista.innerHTML)

    // Limpar campos
    bairroElemento.value = ""
    obsElemento.value = ""
    tipoElemento.selectedIndex = 0
}

function removerCard(botao) {
    if (confirm("Deseja remover este registro específico?")) {
        botao.parentNode.remove()
        localStorage.setItem('mapaRoraima', lista.innerHTML)
    }
}

function limpar() {
    if (confirm("Deseja realmente limpar todos os registros?")) {
        lista.innerHTML = ""
        localStorage.removeItem('mapaRoraima')
    }
}