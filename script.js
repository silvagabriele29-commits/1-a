function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
  
    if (taskText === "") {
      alert("Digite uma tarefa!");
      return;
    }
  
    const li = document.createElement("li");
  
    li.innerHTML = `
      ${taskText}
      <button class="delete" onclick="removeTask(this)">X</button>
    `;
  
    document.getElementById("taskList").appendChild(li);
  
    input.value = "";
  }
  
  function removeTask(button) {
    button.parentElement.remove();
  }