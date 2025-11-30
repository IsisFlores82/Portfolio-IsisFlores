
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      // actualizar estilos de botones
      tabs.forEach(t => t.classList.remove("bg-blue-500", "text-white"));
      tab.classList.add("bg-blue-500", "text-white");

      // mostrar/ocultar contenido
      contents.forEach(section => {
        if (section.dataset.tabContent === target) {
          section.classList.remove("hidden");
        } else {
          section.classList.add("hidden");
        }
      });
    });
  });
});