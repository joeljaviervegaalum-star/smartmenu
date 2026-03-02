const form = document.getElementById("dishForm");
const dishList = document.getElementById("dishList");

// Función para guardar platos en localStorage
function saveDishes() {
  const dishes = [];
  document.querySelectorAll("#dishList .dish").forEach(d => {
    const name = d.querySelector("h3").textContent;
    const desc = d.querySelector("p").textContent;
    const price = d.querySelector(".price").textContent.replace("€ ", "");
    const soldout = d.classList.contains("soldout");
    dishes.push({ name, desc, price, soldout });
  });
  localStorage.setItem("dishes", JSON.stringify(dishes));
}

// Cargar platos al iniciar
function loadDishes() {
  const stored = JSON.parse(localStorage.getItem("dishes") || "[]");
  stored.forEach(d => {
    const div = document.createElement("div");
    div.classList.add("dish");
    if(d.soldout) div.classList.add("soldout");
    div.innerHTML = `
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <span class="price">€ ${d.price}</span>
      <button class="toggle">${d.soldout ? "Disponible" : "Esgotar"}</button>
    `;
    dishList.appendChild(div);
  });
}

// Inicializamos
loadDishes();

// Al enviar el formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("dishName").value;
  const desc = document.getElementById("dishDesc").value;
  const price = document.getElementById("dishPrice").value;

  const div = document.createElement("div");
  div.classList.add("dish");
  div.innerHTML = `
    <h3>${name}</h3>
    <p>${desc}</p>
    <span class="price">€ ${price}</span>
    <button class="toggle">Esgotar</button>
  `;
  dishList.appendChild(div);

  form.reset();
  saveDishes();
});

// Botón esgotar
dishList.addEventListener("click", (e) => {
  if (e.target.classList.contains("toggle")) {
    const parentDish = e.target.parentElement;
    parentDish.classList.toggle("soldout");
    e.target.textContent =
      e.target.textContent === "Esgotar" ? "Disponible" : "Esgotar";
    saveDishes();
  }
});