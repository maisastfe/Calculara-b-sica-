
function somar() {
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);
  const resultado = n1 + n2;
  exibirResultado(`A soma é: ${resultado}`);
}

function subtracao() {
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);
  const resultado = n1 - n2;
  exibirResultado(`A subtração é: ${resultado}`);
}

function divisao() {
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);
  if (n2 === 0) {
    exibirResultado("Erro: divisão por zero!");
    return;
  }
  const resultado = n1 / n2;
  exibirResultado(`A divisão é: ${resultado}`);
}

function multiplicacao() {
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);
  const resultado = n1 * n2;
  exibirResultado(`A multiplicação é: ${resultado}`);
}

function exibirResultado(texto) {
  document.getElementById("Resultado").textContent = texto;
}