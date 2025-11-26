function calcular(num1, num2, operacao){
    let resultado;
    if(operacao === "soma"){
        resultado = num1 + num2;
    }else if (operacao === "subtracao"){
        resultado = num1 - num2;
    }else if(operacao === "multiplicacao"){
        resultado = num1 * num2;
    }else if (operacao === "divisao"){
        if(num2 === 0){
            return "Erro: Impossível dividir por Zero!";
        }
        resultado = num1 / num2;
    }else if(operacao === "exponencial"){
        resultado = num1 ** num2;
    }else {
        return "Operacao inválida";
    }
    return resultado;
}

//captura de dados do Usuário via terminal
//pois estou rodando o código no terminal
const readline = require("readline-sync");

let num1 = parseFloat(readline.question("Informe o primeiro valor: "));
let num2 = parseFloat(readline.question("Informe o segundo valor: "));
let operacao = readline.question("escolha a operação (soma, subtracao, multiplicacao, divisao, exponencial): ");

console.log("Resultado:", calcular(num1, num2, operacao));

let opc = readline.question("Deseja Realizar uma nova Operação?");
if (opc == "nao"){
    
}