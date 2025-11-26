console.clear();

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const alunos = [];
let contador = 0;

function perguntarDados() {
    rl.question(`Digite o nome do ${contador + 1}º aluno: `, (nome) => {
        rl.question(`Digite o sobrenome do aluno: `, (sobrenome) => {
            rl.question(`Digite a média das notas do aluno: `, (mediaStr) => {
                const mediaDasNotas = parseFloat(mediaStr);

                if (isNaN(mediaDasNotas)) {
                    console.log("Nota inválida! Tente novamente.");
                    perguntarDados(); // repete a entrada
                    return;
                }

                alunos.push({ nome, sobrenome, mediaDasNotas });
                contador++;

                if (contador < 10) {
                    perguntarDados();
                } else {
                    rl.close();
                    listarAlunos();
                }
            });
        });
    });
}

function listarAlunos(){
    alunos.forEach((aluno) => {
        const situacao = aluno.mediaDasNotas >= 7 ? "aprovado" : "reprovado";
        console.log(`${aluno.nome} - ${aluno.sobrenome} - Nota:${aluno.mediaDasNotas} - ${situacao}`);
    });
}
    
perguntarDados();