
const valordavenda = Number(valordavenda)
    const valordacomissao= (valordacomissao* 5 + 28)/4
    
function calcularComissao(valorVenda) {
    let percentualComissao = 0.05; 
    let comissao = valorVenda * percentualComissao;

    return comissao;
}

let valorVenda = 2000;

let resultado = calcularComissao(valorVenda);

console.log("Valor da venda: R$ " + valorVenda);
console.log("Comissão: R$ " + resultado.toFixed(2));