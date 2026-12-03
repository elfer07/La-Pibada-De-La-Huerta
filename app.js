// ===== DATOS DE LA GALERÍA =====
const imagenes = [
    {
    src: "images/1.jpeg",
    caption: "Remolachas"
    },
    {
    src: "images/2.jpeg",
    caption: "Tomates"
    },
    {
    src: "images/3.jpeg",
    caption: "Zapallos"
    },
    {
    src: "images/4.jpeg",
    caption: "Compañeros de la Huerta"
    },
    {
    src: "images/5.jpeg",
    caption: "Compañeros de la Huerta"
    },
    {
    src: "images/6.jpeg",
    caption: "Compañeros de la Huerta"
    },
    {
    src: "images/7.jpeg",
    caption: "Trabajando en la Huerta"
    },
    {
    src: "images/8.jpeg",
    caption: "Trabajando en la Huerta"
    },
    {
    src: "images/9.jpeg",
    caption: "Trabajando en la Huerta"
    }
];

// ===== GENERAR GALERÍA DINÁMICAMENTE =====
const galeriaGrid = document.getElementById("galeriaGrid");

imagenes.forEach((img, indice) => {
    const item = document.createElement("div");
    item.className = "galeria-item";
    item.innerHTML = `
    <img src="${img.src}" alt="${img.caption}" loading="lazy" />
    <span class="caption">${img.caption}</span>
    `;
    item.addEventListener("click", () => abrirLightbox(indice));
    galeriaGrid.appendChild(item);
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCerrar = document.getElementById("lightboxCerrar");

function abrirLightbox(indice) {
    lightboxImg.src = imagenes[indice].src;
    lightboxImg.alt = imagenes[indice].caption;
    lightbox.classList.add("activo");
}

function cerrarLightbox() {
    lightbox.classList.remove("activo");
    lightboxImg.src = "";
}

lightboxCerrar.addEventListener("click", cerrarLightbox);

// Cerrar al hacer clic fuera de la imagen
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) cerrarLightbox();
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarLightbox();
});