const anobase = 2025;

function calcularIdade(){
    let nome = document.getElementById("nome").value;
    let ano = document.getElementById("ano").value;

    let idade = anobase - ano;
    document.getElementById("mensagem").innerHTML="Olá " + nome + " você tem " + idade + " anos de Idade";
}