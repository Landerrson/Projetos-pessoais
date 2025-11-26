function insert(num){
    document.getElementById("resultado").value += num;
}

function clean(){
    document.getElementById('resultado').value = "";
}

function cleanOne(){
    let valoratual = document.getElementById('resultado').value;
    document.getElementById('resultado').value = valoratual.substring(0, valoratual.length -1);
}

function calcular(){
    let resultado = document.getElementById('resultado').value;
    if(resultado){
        document.getElementById('resultado').value = eval(resultado); //vale lembrar que usar eval ainda é valido por ser uma calculadora local, mas seu uso não é indicado na maioria dos casos
    }
    else{
        document.getElementById('resultado').value = "Erro: Insira valor!!";
        
        //apaga a mensagem depois de 3 segundos
        setTimeout(()=>{
            document.getElementById('resultado').value = "";
        }, 3000);
    }
}