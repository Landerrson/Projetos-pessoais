console.clear();
/*
criar uma algorítimo que forneça nome e sobrenome de cada um dos 10 alunos de uma escola.

O algorítimo deve também deve informar a nota de cada aluno e se o aluno foi aprovado (média das motas maior ou igual a 7) 
ou reprovado (média das notas menor que 7).
*/

const alunos = [
    {
        nome:'Pedro',
        sobrenome: 'Alcantara',
        mediaDasNotas: 7
    },
    {
        nome: 'Bruno',
        sobrenome: 'Silva',
        mediaDasNotas: 8
    },
    {
        nome: 'Amanda',
        sobrenome: 'Santos',
        mediaDasNotas: 8
    },
    {
        nome: 'Aline',
        sobrenome: 'Ferroso',
        mediaDasNotas: 3
    },
    {
        nome: 'Mateus',
        sobrenome: 'Moraes',
        mediaDasNotas: 7
    },
    {
        nome: 'Leandro',
        sobrenome: 'Antunes',
        mediaDasNotas: 10
    },
    {
        nome: 'Silvia Camargo',
        sobrenome: 'Alcântara',
        mediaDasNotas: 9
    },
    {
        nome: 'Evandro',
        sobrenome: 'Silveira',
        mediaDasNotas: 0
    },
    {
        nome: 'Marcônio',
        sobrenome: 'Lima',
        mediaDasNotas: 6
    },
    {
        nome: 'Adalberto',
        sobrenome: 'Cavalcante',
        mediaDasNotas: 5
    }
];

function listaAlunos(){
    alunos.forEach((aluno) => {
        const situacao = aluno.mediaDasNotas >= 7 ? "aprovado" : "reprovado";
        console.log(`${aluno.nome} - ${aluno.sobrenome} - Nota:${aluno.mediaDasNotas} - ${situacao}`);
    });
}
listaAlunos();
