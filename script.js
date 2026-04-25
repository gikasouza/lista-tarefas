function adicionarTarefa() {
  let input = document.getElementById("tarefaInput");
  let lista = document.getElementById("lista");

  let novaTarefa = document.createElement("li");
  novaTarefa.textContent = input.value;

  novaTarefa.onclick = function() {
    this.remove();
  };

  lista.appendChild(novaTarefa);

  input.value = "";
}