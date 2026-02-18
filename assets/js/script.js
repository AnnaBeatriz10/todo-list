const userInput = document.getElementById("userInput");
const todoAddButton = document.getElementById("todoAddButton");
const todoList = document.getElementById("todoList");

function addTarefa() {
  const tarefaDaLista = userInput.value;
  const li = document.createElement("li");

  if (tarefaDaLista === "") {
      alert("Por favor, insira uma tarefa");
  } else {
    li.innerText = tarefaDaLista;
    todoList.appendChild(li);
    userInput.value = "";

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.innerText = "Concluir";
    deleteButton.addEventListener("click", () => {
      todoList.removeChild(li);
    });
    li.appendChild(deleteButton);
  }
}

todoAddButton.addEventListener("click", () => {
  addTarefa();
})