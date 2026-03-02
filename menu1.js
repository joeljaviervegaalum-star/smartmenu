const menuContainer = document.querySelector(".menu");

function loadMenu() {
  menuContainer.innerHTML = ""; // limpiar menú
  const stored = JSON.parse(localStorage.getItem("dishes") || "[]");
  
  // Agrupamos por categoría si quieres, o todo junto
  stored.forEach(d => {
    if(d.soldout) return; // ignorar platos agotados
    const div = document.createElement("div");
    div.classList.add("dish", "available");
    div.innerHTML = `
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <span class="price">${d.price}€</span>
    `;
    menuContainer.appendChild(div);
  });
}

// Actualiza cada vez que cargamos la página
window.addEventListener("DOMContentLoaded", loadMenu);