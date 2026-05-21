let nomeInsumo = prompt("Digite o nome do insumo industrial");
let quantidadePedido = parseInt(prompt("Digite a quantidade que você precisa"));
let quantidadeEstoqueMin = parseInt(prompt("Digite a quantidade de itens no estoque"));


if(quantidadePedido > quantidadeEstoqueMin){
    alert(`Estoque insuficiente`);
}
else{alert(`O produto: (${nomeInsumo}) foi comprado pela equipe: ${quantidadeEstoqueMin}`);}

    