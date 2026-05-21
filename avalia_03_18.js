let salario = parseInt(prompt("Digite seu salário"));
let tempoNaEmpresa = parseInt(prompt("Digite seu tempo na empresa(em anos)"));
if (tempoNaEmpresa > 5){
    alert(`Seu salário atual é de ${salario}, mas você recebeu um bônus de 10%, você receberá ${salario*0.1 + salario}`);
}else if(tempoNaEmpresa <= 5){
    alert(`Seu salário atual é de ${salario}, mas você recebeu um bônus de 5%, você receberá ${salario*0.05 + salario}`);
}