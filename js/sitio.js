(function () {
  var cat = "todo";
  var q = document.getElementById("q");
  var cards = document.querySelectorAll(".card");
  var vacio = document.getElementById("vacio");
  var ficha = document.getElementById("ficha");

  function aplicar() {
    var texto = q.value.trim().toLowerCase();
    var n = 0;
    cards.forEach(function (card) {
      var ok = (cat === "todo" || card.dataset.cat === cat) &&
        (!texto || card.dataset.nombre.toLowerCase().indexOf(texto) !== -1);
      card.hidden = !ok;
      if (ok) n += 1;
    });
    vacio.hidden = n > 0;
  }

  document.querySelectorAll(".cat").forEach(function (boton) {
    boton.addEventListener("click", function () {
      cat = boton.dataset.cat;
      document.querySelectorAll(".cat").forEach(function (b) {
        b.classList.toggle("is-on", b === boton);
      });
      aplicar();
    });
  });

  document.getElementById("busca").addEventListener("submit", function (e) {
    e.preventDefault();
    aplicar();
  });
  q.addEventListener("input", aplicar);

  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("click", function () {
      document.getElementById("ficha-foto").src = card.dataset.foto;
      document.getElementById("ficha-foto").alt = card.dataset.nombre;
      document.getElementById("ficha-titulo").textContent = card.dataset.nombre;
      document.getElementById("ficha-precio").textContent = card.dataset.precio;
      document.getElementById("ficha-texto").textContent = card.dataset.texto;
      ficha.showModal();
    });
  });

  document.getElementById("ficha-cerrar").addEventListener("click", function () {
    ficha.close();
  });
  document.getElementById("ficha-ok").addEventListener("click", function () {
    ficha.close();
  });
})();
