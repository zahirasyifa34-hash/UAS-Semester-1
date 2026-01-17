const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalTask = document.getElementById("totalTask");
const doneTask = document.getElementById("doneTask");

function addTask() {
  const taskText = taskInput.value.trim();

  // Validasi input
  if (taskText === "") {
    alert("Nama tugas tidak boleh kosong!");
    return;
  }

  const li = document.createElement("li");

  // Checkbox selesai
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.onclick = updateCount;

  // Nama tugas
  const span = document.createElement("span");
  span.textContent = " " + taskText;

  // Tombol hapus
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.onclick = function () {
    li.remove();
    updateCount();
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  taskInput.value = "";

  updateCount();
}

function updateCount() {
  const tasks = taskList.children;
  let done = 0;

  for (let task of tasks) {
    const checkbox = task.querySelector("input");
    const span = task.querySelector("span");

    if (checkbox.checked) {
      done++;
      span.classList.add("done");
    } else {
      span.classList.remove("done");
    }
  }

  totalTask.textContent = tasks.length;
  doneTask.textContent = done;
}
if (taskText === "") {
  Swal.fire({
    icon: 'warning',
    title: 'Oops!',
    text: 'Nama tugas tidak boleh kosong!'
  });
  return;
}
