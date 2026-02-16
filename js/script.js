const imagens = ["/src/12Cilindri.jpg", "/src/californiaTF149M.jpg", "/src/gtbDaytona.jpg", "/src/gtsTurbo.webp", "/src/portoFIno.jpg"];
const alternativoDesc = ["12 Cilindri", "California T F149M", "GTB Daytona", "GTS Turbo", "Portofino"]
let indice = 0

function proxImg() {
    indice = (indice + 1) % imagens.length;
    document.getElementById("imagemTurismo").src = imagens[indice];
    document.getElementById("desc").textContent = alternativoDesc[indice]
}

function antImg() {
    indice = (indice - 1 + imagens.length) % imagens.length;
    document.getElementById("imagemTurismo").src = imagens[indice];
    document.getElementById("desc").textContent = alternativoDesc[indice]
}

window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navegavel');
  if (window.scrollY > 0) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});