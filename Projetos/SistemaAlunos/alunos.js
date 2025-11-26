const alunos = [];

document.getElementById("form-cadastro").addEventListener("submit", function (event) {
    event.preventDefault(); //impede o formulário de recarregar a página


    const nome = document.getElementById("nome").value.trim();
    const sobrenome = document.getElementById("sobrenome").value.trim();
    const media = parseFloat(document.getElementById("media").value);

    if (!nome || !sobrenome || isNaN(media)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const situacao = media >= 7 ? "Aprovado" : "Reprovado"; //Esse trecho é uma forma resumida de um if/else, usando o operador ternário (? :).
    const aluno = { nome, sobrenome, media, situacao }; //Aqui está sendo criado um objeto JavaScript chamado aluno com suas devidas propriedades (forma resumida de criação de objeto)
    alunos.push(aluno); //o objeto aluno criado é adicionado ao final do array alunos. 

    atualizarLista();    // <- Atualiza a lista na tela
    limparCampos();      // <- Limpa os campos do formulário

    

});

function atualizarLista() {
    const ul = document.getElementById("alunos-ul");
    ul.innerHTML = ""; // limpa a lista

    alunos.forEach((aluno, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${aluno.nome} ${aluno.sobrenome} - Nota: ${aluno.media} - ${aluno.situacao}`;
        ul.appendChild(li);
        
    });
}

    // limpar campos
    function limparCampos(){
        document.getElementById('nome').value = "";
        document.getElementById('sobrenome').value = "";
        document.getElementById('media').value = "";
    }
    
    document.getElementById("Clean").addEventListener("click", () => {
    alunos.length = 0;
    atualizarLista();
});
