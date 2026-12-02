// ===== DATOS DE LA GALERÍA =====
const imagenes = [
    {
    src: "images/1.jpeg",
    caption: "Lechugas frescas de la mañana"
    },
    {
    src: "images/2.jpeg",
    caption: "Tomates madurando al sol"
    },
    {
    src: "images/3.jpeg",
    caption: "Zanahorias recién cosechadas"
    },
    {
    src: "images/4.jpeg",
    caption: "Plantas aromáticas"
    },
    {
    src: "images/5.jpeg",
    caption: "Flores que atraen polinizadores"
    },
    {
    src: "images/6.jpeg",
    caption: "El rincón de la huerta"
    },
    {
    src: "images/7.jpeg",
    caption: "El rincón de la huerta"
    },
    {
    src: "images/8.jpeg",
    caption: "El rincón de la huerta"
    },
    {
    src: "images/9.jpeg",
    caption: "El rincón de la huerta"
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