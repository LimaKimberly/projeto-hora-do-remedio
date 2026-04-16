const somAlerta = new Audio('https://notificationsounds.com');
const btnAdicionar = document.getElementById('adicionar');
const lista = document.getElementById('listaRemedios');

let meusRemedios = [];

btnAdicionar.addEventListener('click', function(){
    const nome = document.getElementById('remedio').value;
    const hora = document.getElementById('horario').value;
    const tempo = document.getElementById('intervalo').value;

    if (nome && hora && tempo){
        const novoRemedio = {nome, hora, tempo};
        meusRemedios.push(novoRemedio);
        exibirNaTela();
    } else {
        alert("Preencha tudo!");
    }
});

function exibirNaTela() {
    lista.innerHTML = "";
    
    meusRemedios.forEach((item, index) => {
        const li = document.createElement('li');  
        
        li.innerHTML = `
            <span><strong>${item.nome}</strong> - Próxima: ${item.hora}</span>
            <button class="btn-excluir" onclick="removerRemedio(${index})">Excluir</button>
        `;
        
        lista.appendChild(li);
    });
}

function removerRemedio(index) {
    meusRemedios.splice(index, 1); 
    exibirNaTela(); 
}
setInterval(function (){
    const agora = new Date();
    const horaAtual = agora.getHours().toString().padStart(2, '0') + ":" + 
                      agora.getMinutes().toString().padStart(2, '0');

    meusRemedios.forEach(remedio => {
        if (remedio.hora === horaAtual){
            somAlerta.play();
            alert("HORA DO REMEDIO: " + remedio.nome);
            let [h, m] = remedio.hora.split(':').map(Number);
            h = (h + Number(remedio.tempo)) % 24;
            const novaHora = h.toString().padStart(2, '0') + ":" +
                             m.toString().padStart(2, '0');
            remedio.hora = novaHora;
        exibirNaTela();
        console.log("Próxima dose agendada para : " + novaHora);
            }
    });
}, 60000); 