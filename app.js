// ===== DATOS DE LA GALERÍA =====
const imagenes = [
    {
    src: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800",
    caption: "Lechugas frescas de la mañana"
    },
    {
    src: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800",
    caption: "Tomates madurando al sol"
    },
    {
    src: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800",
    caption: "Zanahorias recién cosechadas"
    },
    {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
    caption: "Plantas aromáticas"
    },
    {
    src: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800",
    caption: "Flores que atraen polinizadores"
    },
    {
    src: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800",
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