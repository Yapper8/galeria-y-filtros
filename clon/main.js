// Interacciones de tu recreación (JavaScript puro)
const FOTOS = [
    {
        id: "1",
        titulo: "Retrato con luz cálida",
        categoria: "Retrato",
        efecto: "Tono dorado",
        etiquetas: ["retrato", "cálido", "suave"],
        imagen: "https://picsum.photos/id/1005/600/400",
        descripcion: "Ajuste suave de temperatura y contraste para resaltar retratos en exteriores."
    },
    {
        id: "2",
        titulo: "Montaña al atardecer",
        categoria: "Paisaje",
        efecto: "Color vivo",
        etiquetas: ["paisaje", "atardecer", "nubes"],
        imagen: "https://picsum.photos/id/1018/600/400",
        descripcion: "Realce equilibrado de sombras y tonos cielo sin saturar la escena."
    },
    {
        id: "3",
        titulo: "Sendero en el bosque",
        categoria: "Naturaleza",
        efecto: "Niebla suave",
        etiquetas: ["bosque", "verde", "calma"],
        imagen: "https://picsum.photos/id/1015/600/400",
        descripcion: "Filtro limpio con neblina sutil y definición natural para escenas de bosque."
    },
    {
        id: "4",
        titulo: "Mirada en primer plano",
        categoria: "Retrato",
        efecto: "Blanco y negro",
        etiquetas: ["retrato", "monocromo", "detalle"],
        imagen: "https://picsum.photos/id/1027/600/400",
        descripcion: "Escala de grises con buen contraste para destacar expresión y texturas."
    },
    {
        id: "5",
        titulo: "Horizonte marino",
        categoria: "Paisaje",
        efecto: "Tono dorado",
        etiquetas: ["mar", "horizonte", "luz"],
        imagen: "https://picsum.photos/id/1016/600/400",
        descripcion: "Balance de luces para costas y cielos abiertos con carga ligera."
    },
    {
        id: "6",
        titulo: "Follaje de temporada",
        categoria: "Naturaleza",
        efecto: "Color vivo",
        etiquetas: ["hojas", "otoño", "textura"],
        imagen: "https://picsum.photos/id/1024/600/400",
        descripcion: "Resalta detalles finos y colores naturales manteniendo transiciones limpias."
    }
];

function renderListado() {
    const grid = document.getElementById("gallery-grid");
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const effectSelect = document.getElementById("effect-select");

    if (!grid) return;

    function actualizar() {
        const texto = (searchInput?.value || "").toLowerCase().trim();
        const categoria = categorySelect?.value || "todas";
        const efecto = effectSelect?.value || "todos";

        const filtradas = FOTOS.filter((foto) => {
            const coincideCategoria = categoria === "todas" || foto.categoria === categoria;
            const coincideEfecto = efecto === "todos" || foto.efecto === efecto;
            const coincideTexto =
                !texto ||
                foto.titulo.toLowerCase().includes(texto) ||
                foto.etiquetas.some((tag) => tag.includes(texto));
            return coincideCategoria && coincideEfecto && coincideTexto;
        });

        if (filtradas.length === 0) {
            grid.innerHTML = '<div class="card"><p>No hay fotos que coincidan con ese filtro.</p></div>';
            return;
        }

        grid.innerHTML = filtradas
            .map(
                (foto) => `
        <article class="card">
          <img class="thumb" src="${foto.imagen}" alt="${foto.titulo}" />
          <span class="badge">${foto.categoria} · ${foto.efecto}</span>
          <h3>${foto.titulo}</h3>
          <p>${foto.descripcion}</p>
          <a class="btn" href="detalle.html?id=${encodeURIComponent(foto.id)}">Ver detalle</a>
        </article>
      `
            )
            .join("");
    }

    searchInput?.addEventListener("input", actualizar);
    categorySelect?.addEventListener("change", actualizar);
    effectSelect?.addEventListener("change", actualizar);
    actualizar();
}

function renderDetalle() {
    const contenedor = document.getElementById("detail-view");
    if (!contenedor) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "1";
    const foto = FOTOS.find((item) => item.id === id) || FOTOS[0];

    contenedor.innerHTML = `
    <article class="card">
      <img class="thumb" src="${foto.imagen}" alt="${foto.titulo}" style="height: 280px;" />
      <span class="badge">${foto.categoria} · Efecto: ${foto.efecto}</span>
      <h2>${foto.titulo}</h2>
      <p>${foto.descripcion}</p>
      <p><strong>Etiquetas:</strong> ${foto.etiquetas.join(", ")}</p>
      <a class="btn" href="listado.html">Volver al listado</a>
    </article>
  `;
}

renderListado();
renderDetalle();