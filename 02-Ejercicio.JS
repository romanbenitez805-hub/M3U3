

const textarea = document.getElementById("miTextarea");
const contador = document.getElementById("contador");
const max = textarea.getAttribute("maxlength");

textarea.addEventListener("input", () => {
  const longitud = textarea.value.length;
  contador.textContent = `${longitud} / ${max} caracteres`;
});

