class CardNews extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({ mode: "open" })
        shadow.appendChild(this.build())
        shadow.appendChild(this.style());
    }

    build() {
        const componentRoot = document.createElement("div");
        componentRoot.setAttribute("class", "card");

        const cardLeft = document.createElement("div");
        cardLeft.setAttribute("class", "card-left");

        const author = document.createElement("span");
        author.textContent = "Vagas de Empregos";

        
        const authorInfo = document.createElement("span");
        const authorImg = document.createElement("img");
        authorImg.src = "../../assets/muttley.png";
        authorImg.alt = "Foto do perfil";
        authorInfo.appendChild(authorImg);
        authorInfo.appendChild(document.createTextNode("Muttley Vigarista"));


        const linkTitle = document.createElement("h1");
        linkTitle.textContent = "Dick Vigarista Contrata DEVs";

        const newContent = document.createElement("p");
        newContent.textContent = 'Procura-se Devs que saibam trabalhar sobre pressão, para trabalhar no Projetc Catch the Pigeon. Ambiente acolhedor e amigável, dando ênfase no crescimento pessoal. Café por conta da casa.!!';

        cardLeft.appendChild(author);
        cardLeft.appendChild(document.createElement("br"));
        cardLeft.appendChild(authorInfo);
        cardLeft.appendChild(linkTitle);
        cardLeft.appendChild(newContent);

        const cardRight = document.createElement("div");
        cardRight.setAttribute("class", "card-right");

        const newsImage = document.createElement ("img");
        newsImage.src = "../../assets/dick_vigarista.jpg";
        newsImage.alt = "Imagem da Notícia";

        cardRight.appendChild(newsImage);
        
        componentRoot.appendChild(cardLeft);
        componentRoot.appendChild(cardRight);

        return componentRoot;
    }

    style(){
        const style = document.createElement("style");
        style.textContent = `
        .card {
    /* 1. LIGA O FLEXBOX */
    display: flex;

    /* (Opcional) Define a direção como linha. Já é o padrão, mas bom para clareza. */
    flex-direction: row;

    /* Dando uma aparência ao card */
    height: 500px;
    width: 900px;
    max-width: 100%;
    /* Para responsividade básica */
    margin: 0 auto;
    /* Centraliza o card na página */

    border: 1px solid #ddd;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    background-color: #fff;
    overflow: hidden;
    /* Importante para a imagem não "vazar" */
}

/* --- Lado Esquerdo (Conteúdo) --- */
.card-left {
    /* 2. FAZ ESTE LADO OCUPAR 50% */
    flex: 1;

    padding: 30px;
    /* Espaçamento interno */
    display: flex;
    flex-direction: column;
    justify-content: center;
    /* Centraliza o conteúdo (título, texto) verticalmente */
}

.card {
    /* 1. LIGA O FLEXBOX */
    display: flex;

    /* (Opcional) Define a direção como linha. Já é o padrão, mas bom para clareza. */
    flex-direction: row;

    /* Dando uma aparência ao card */
    height: 500px;
    width: 900px;
    max-width: 100%;
    /* Para responsividade básica */
    margin: 0 auto;
    /* Centraliza o card na página */

    border: 1px solid #ddd;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    background-color: #fff;
    overflow: hidden;
    /* Importante para a imagem não "vazar" */
}

/* --- Lado Direito (Imagem) --- */
.card-right {
    /* 3. FAZ ESTE LADO OCUPAR OS OUTROS 50% */
    flex: 1;
}

/* --- AJUSTES NOS ELEMENTOS INTERNOS (para ficar bonito) --- */

.profile {
    display: flex;
    align-items: center;
    /* Alinha a fotinho do Muttley com o nome */
    margin-top: 15px;
    margin-bottom: 40px;
}

.profile img {
    width: 60px;
    height: 70px;
    border-radius: 50%;
    /* Deixa a foto redonda */
    margin-right: 10px;
    object-fit: cover;
    /* Caso a imagem do Muttley não seja quadrada */
}

.card-left h1 {
    margin-bottom: 1px;
}

.card-left p {
    line-height: 1.6;
    /* Melhora a leitura */
    color: #555;
}

/* 4. ESSENCIAL: Fazer a imagem da direita preencher seu espaço */
.card-right img {
    width: 100%;
    height: 100%;

    /* Isso impede que a imagem fique distorcida.
       Ela vai cobrir todo o espaço, cortando o que sobrar. */
    object-fit: cover;
}
        `;
        return style;
    }
    
}

customElements.define('card-news', CardNews)