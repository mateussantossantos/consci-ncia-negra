const frases = [
    {
        texto: "A nossa luta é por respeito, por igualdade e pelo direito de viver com dignidade.",
        autor: "Lélia Gonzalez"
    },
    {
        texto: "Numa sociedade racista, não basta não ser racista. É preciso ser antirracista.",
        autor: "Angela Davis"
    },
    {
        texto: "Eu não sou livre enquanto outra mulher for prisioneira, mesmo que as correntes dela sejam diferentes das minhas.",
        autor: "Audre Lorde"
    },
    {
        texto: "A cultura de um povo é o seu maior patrimônio.",
        autor: "Abdias do Nascimento"
    }
];

const fraseElemento = document.getElementById("frase-inspiração");
const autorElemento = document.querySelector(".citacao .autor");
const btnFrase = document.getElementById("btn-frase");

btnFrase.addEventListener("click", () => {
    const indiceAleatorio = Math.floor(Math.random() * frases.length);
    fraseElemento.textContent = `"${frases[indiceAleatorio].texto}"`;
    autorElemento.textContent = `— ${frases[indiceAleatorio].autor}`;
});