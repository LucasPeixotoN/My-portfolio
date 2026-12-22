    // Load the navbar component into the page
fetch('components/navbar.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('navbar').innerHTML = data;
    });

// Load the footer component into the page
fetch('components/footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('footer').innerHTML = data;
    });

    // Load the WhatsApp button component into the page
fetch('components/whatsapp.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('whatsapp').innerHTML = data;
    });

    const PLACEHOLDER_IMG = "https://dummyimage.com/300x400/343a40/6c757d";

const projects = [
  {
    title: "Barbearia Nunes",
    description: "Uma landing page de uma barbearia no centro da cidade de Soorcaba onde foi utilizado HTML, CSS, javascript, bootstrap, node.js, github, github pages, google analitics, google search console e minificação do projeto.",
    image: "assets/projeto2.png",
    alt: "Captura de tela da loja Barbearia Nunes",
    url: "https://lucaspeixoton.github.io/Landingpage_nunes/",
  },
  {
    title: "Glitch Flow Shop",
    description: "Uma loja virtual de eletronicos utilizando banco de dados firebase, HTML, CSS, javascript, bootstrap, node.js, github e Netlify.",
    image: "assets/glitch_flow.png",
    alt: "Captura de tela da loja Glitch Flow Shop",
    url: "https://glitch-4c78b.web.app/",
  },
  // Para adicionar um projeto, copie o bloco acima e edite:
  // {
  //   title: "Nome do projeto",
  //   description: "Descrição curta.",
  //   image: "assets/meu_projeto.png",
  //   alt: "Descrição da imagem",
  //   url: "https://link-do-projeto.com",
  // },
];

function createProjectCard({ title, description, image = PLACEHOLDER_IMG, alt = title, url }) {
  const tag = url ? `a href="${url}" class="card-link"` : "div";
  const closeTag = url ? "a" : "div";

  return `
    <${tag}>
      <div class="card overflow-hidden shadow rounded-4 border-0 mb-5">
        <div class="card-body p-0">
          <div class="d-flex align-items-center">
            <div class="p-4 p-md-5">
              <h2 class="fw-bolder">${title}</h2>
              <p>${description}</p>
            </div>
            <img class="project-img" src="${image}" alt="${alt}" loading="lazy" />
          </div>
        </div>
      </div>
    </${closeTag}>`;
}

document.getElementById("projects-list").innerHTML = projects
  .map(createProjectCard)
  .join("");