
function changecollor() {
    const texto = document.getElementById("cor");

    // Gera uma cor aleatória em hexadecimal
    const corAleatoria = "#" + Math.floor(Math.random() * 16777215).toString(16);

    // Aplica a cor ao texto
    texto.style.color = corAleatoria;

    // Muda e mostra a cor no texto
    texto.innerHTML = "é assim que um camaleão faz ";
}

function changecollorBack() {
    const texto = document.getElementById("cor");
    
    texto.style.color = "black";
    texto.innerHTML = "sou um texto que muda de cor";
}

function mudarImagem(){
    const img = document.getElementById("img");
    img.src="https://en.anmosugoi.com/wp-content/uploads/2023/11/frieren-2.webp";
    img.style.width= "240px";
    img.style.height = "auto";
    
}
function ocultarImagem(){
    const img = document.getElementById("img");
    img.src="https://cdn3.iconfinder.com/data/icons/meteocons/512/n-a-512.png";
    img.style.width ="60px";
    img.style.height = "auto";
}
//função para execução única no botão
//function revelaVideo(){
    //const video = document.getElementById("video");
    //const source = document.getElementById("sourceVideo");

    //source.src="videos/Calculadora_JS.mp4";
    //video.style.display = "block";       // Faz o vídeo aparecer na página
    //video.load();
    //video.play();
//}

//função revelar e ocultar pelo mesmo botão
function revelaVideo() {
    const video = document.getElementById("video");
    const source = document.getElementById("sourceVideo");
    const botao = document.querySelector(".btn-video");  // Seleciona o botão (pode mudar a classe se quiser)

    if (video.style.display === "none") {
        // Se o vídeo estiver escondido → Revela e toca
        source.src = "videos/Calculadora_JS.mp4";
        video.style.display = "block";
        video.load();
        video.play();
        botao.innerText = "Ocultar vídeo";
    } else {
        // Se o vídeo já estiver visível → Oculta e pausa
        video.pause();
        video.style.display = "none";
        botao.innerText = "Revelar vídeo";
    }
}