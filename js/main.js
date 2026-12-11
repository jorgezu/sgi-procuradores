(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("contacto-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var value = function (name) {
      var field = form.elements.namedItem(name);
      return field && field.value ? field.value.trim() : "";
    };

    var lines = [
      "Nombre: " + value("nombre"),
      "Correo: " + value("email"),
      "Teléfono: " + (value("telefono") || "no indicado"),
      "Perfil: " + value("perfil"),
      "",
      value("mensaje")
    ];

    var subject = "Consulta desde la web — " + value("nombre");
    var href =
      "mailto:susana@sgiprocuradores.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    var status = document.getElementById("form-status");
    if (status) {
      status.hidden = false;
      status.textContent =
        "Se abrirá su programa de correo para enviar el mensaje a susana@sgiprocuradores.com. Si no ocurre, escriba directamente a esa dirección.";
    }

    window.location.href = href;
  });
})();
