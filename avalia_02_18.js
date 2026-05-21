let idade = parseInt(prompt("Digite sua idade")), certificacaoTec = prompt("Você tem certificação técnica?(sim/nao)").toLowerCase();

if(idade > 18 & certificacaoTec == 'sim'){
    alert("Pasagem liberada, você atende os requisitos minimos!");
}else{alert("pasagem bloqueada, você não atende os requisitos minimos!")}
