const URL = "https://japceibal.github.io/japflix_api/movies-data.json"; /*1. Datos*/

// Elementos del DOM

const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");
const lista = document.getElementById("lista");

// Elementos offcanvas /*3. Detalle*/ 
const offcanvasTitle = document.getElementById("offcanvasTitle");
const offcanvasOverview = document.getElementById("offcanvasOverview");
const offcanvasGenres = document.getElementById("offcanvasGenres");
const dropYear = document.getElementById("dropYear");
const dropRuntime = document.getElementById("dropRuntime");
const dropBudget = document.getElementById("dropBudget");
const dropRevenue = document.getElementById("dropRevenue");

let movies = [];

// Traer los datos cuando cargue la página
fetch(URL)
  .then((res) => res.json())
  .then((data) => {
    movies = data; // Guardamos para búsquedas
  })
  .catch((err) => console.error("Error cargando películas:", err));

// 2. Buscar películas
btnBuscar.addEventListener("click", () => {
  const query = inputBuscar.value.trim().toLowerCase();
  lista.innerHTML = "";

  if (query === "") return;

  const resultados = movies.filter((m) => {
    const { title, genres, tagline, overview } = m;
    return (
      title.toLowerCase().includes(query) ||
      tagline?.toLowerCase().includes(query) ||
      overview?.toLowerCase().includes(query) ||
      genres.join(" ").toLowerCase().includes(query)
    );
  });

  if (resultados.length === 0) {
    lista.innerHTML = `<li class="list-group-item bg-secondary text-light">No se encontraron resultados.</li>`;
    return;
  }

  resultados.forEach((movie) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item list-group-item-action bg-dark text-light d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <h5 class="mb-1">${movie.title}</h5>
        <small>${movie.tagline || ""}</small>
      </div>
      <div>${getStars(movie.vote_average)}</div>
    `;
    li.addEventListener("click", () => mostrarDetalle(movie));
    lista.appendChild(li);
  });
});

// 3. Mostrar detalle en Offcanvas
function mostrarDetalle(movie) {
  offcanvasTitle.textContent = movie.title;
  offcanvasOverview.textContent = movie.overview;
  //obtener nombre de los géneros y unirlos con comas
  offcanvasGenres.textContent = movie.genres.map((g) => g.name).join(", ");

  const year = new Date(movie.release_date).getFullYear();
  dropYear.textContent = `Año: ${year}`;
  dropRuntime.textContent = `Duración: ${movie.runtime} min`;
  dropBudget.textContent = `Presupuesto: $${movie.budget.toLocaleString()}`;
  dropRevenue.textContent = `Ganancias: $${movie.revenue.toLocaleString()}`;

  const offcanvas = new bootstrap.Offcanvas(
    document.getElementById("offcanvasMovie")
  );
  offcanvas.show();
}

// 4. Estrellas
function getStars(vote) {
  const rating = Math.round(vote / 2);
  return Array.from(
    { length: 5 },
    (_, i) =>
      `<span class="fa fa-star ${
        i < rating ? "checked text-warning" : ""
      }"></span>`
  ).join("");
}