let produção = 0;
let quantidadeItens;
for(dias = 1; dias <=5; dias++){
    quantidadeItens = parseInt(prompt("Digite a quantidade de peças produzidas no dia"));
    produção = quantidadeItens + produção;
}
let media = produção/5;
alert(`Na semana foram produzidas ${produção} e em média foram produzidas ${media.toFixed(1)} por dia`);