function repetirFruta() {
  let fruta = document.getElementById("fruta").value;
  let quantidade = Number(document.getElementById("quantidade").value);

  let resultado = "";

  for (let i = 1; i <= quantidade; i++) {
    resultado += fruta;

    if (i < quantidade) {
      resultado += " * ";
    }
  }

  document.getElementById("resultado").textContent = resultado;
}
