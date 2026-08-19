interface Task {
  name: string;
  size: string;
  desc: string;
}

document.addEventListener("DOMContentLoaded", () => {
  const addButton = document.querySelector(".add-btn") as HTMLButtonElement;
  const modalOverlay = document.getElementById(
    "taskModalOverlay",
  ) as HTMLDivElement;
  const modalCloseButton = document.querySelector(
    ".modal-close",
  ) as HTMLButtonElement;
  const cancelButton = document.querySelector(
    ".modal-cancel-btn",
  ) as HTMLButtonElement;
  const taskForm = document.getElementById("taskForm") as HTMLFormElement;
  const titleInput = document.getElementById("taskTitle") as HTMLInputElement;
  const priorityInput = document.getElementById(
    "taskPriority",
  ) as HTMLSelectElement;

  if (!addButton || !modalOverlay || !taskForm) {
    return;
  }

  function openModal(): void {
    modalOverlay.hidden = false;
    document.body.classList.add("modal-open");
    titleInput.focus();
  }

  function closeModal(): void {
    modalOverlay.hidden = true;
    document.body.classList.remove("modal-open");
    taskForm.reset();
    priorityInput.value = "medium";
  }

  addButton.addEventListener("click", openModal);
  modalCloseButton.addEventListener("click", closeModal);
  cancelButton.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", (event: MouseEvent) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape" && modalOverlay.hidden === false) {
      closeModal();
    }
  });

  taskForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    closeModal();
  });
});

const title = document.querySelector(".title") as HTMLInputElement;
const size = document.querySelector(".size") as HTMLSelectElement;
const date = document.querySelector(".date") as HTMLInputElement;
const desc = document.querySelector(".desc") as HTMLTextAreaElement;
const add = document.querySelector(".add") as HTMLButtonElement;

var list: Task[];
if (localStorage.getItem("list") === null) {
  list = [];
} else {
  list = JSON.parse(localStorage.getItem("list") as string) || [];

  list = list.filter((item) => item !== null);

  display();
}

function addTack(): void {
  let user: Task = {
    name: title.value,
    size: size.value,
    desc: desc.value,
  };

  list.push(user);
  localStorage.setItem("list", JSON.stringify(list));
  display();
}

add.addEventListener("click", addTack);

function getPriorityClass(size: string): string | undefined {
  if (size === "small") {
    return "priority-small";
  } else if (size === "medium") {
    return "priority-medium";
  } else if (size === "high") {
    return "priority-hard";
  }
}

function display(): void {
  var cat = "";
  for (let i = 0; i < list.length; i++) {
    cat += `

    <div class="">
<div class="flex">
    <button class="del"  onclick="deleteList(${i})"><i class="fas fa-trash"></i></button>
    <button class="up" onclick="update(${i})" ><i class="fas fa-pen"></i></button>
</div>
                         <div class="task-number">
                            <span></span>
                            <small>#001</small>
                        </div>

                        <h3>${list[i].name} </h3>
                        <p class="gg">${list[i].desc}</p>
            

                        <div class="priority  ${getPriorityClass(list[i].size)}">
                            <span></span>
                        ${list[i].size}
                        </div>
                        <div class="task-time">
                            <i class="fa-regular fa-clock"></i>
                            Just now
                        </div>

                        <div class="card-divider"></div>

                        <div class="task-actions">
                        <button class="to-do d-none">
                                <i class="fa-solid fa-play"></i>
                                To Do
                            </button>
                            <button class="start-btn" onclick="cut(${i})">
                                <i class="fa-solid fa-play"></i>
                                Start
                            </button>

                            <button class="complete-btn"  onclick="completeTask(${i})">
                                <i class="fa-solid fa-check"></i>
                                Complete
                            </button>
                        </div>
                     </div>


`;
  }
  (document.querySelector(".task-card") as HTMLElement).innerHTML = cat;
}

const del = document.querySelector(".del") as HTMLButtonElement;
const up = document.querySelector(".up") as HTMLButtonElement;

function deleteList(i: number): void {
  list.splice(i, 1);
  localStorage.setItem("list", JSON.stringify(list));
  display();
}

let form = document.querySelector(".modal-overlay") as HTMLDivElement;
let myIndex: number;
let currentList = "";
function update(index: number): void {
  myIndex = index;
  currentList = "todo";

  title.value = list[index].name;
  size.value = list[index].size;
  desc.value = list[index].desc;

  form.hidden = false;

  (document.querySelector(".updata") as HTMLElement).classList.remove("d-none");
  (document.querySelector(".add") as HTMLElement).classList.add("d-none");
}

const edit = document.querySelector(".updata") as HTMLButtonElement;
edit.addEventListener("click", function (): void {
  let user: Task = {
    name: title.value,
    size: size.value,
    desc: desc.value,
  };

  list[myIndex] = user;
  localStorage.setItem("list", JSON.stringify(list));
  display();
  form.hidden = true;
});

const pro = document.querySelector(".pro") as HTMLElement;

let list2: Task[];

if (localStorage.getItem("list2") === null) {
  list2 = [];
} else {
  list2 = JSON.parse(localStorage.getItem("list2") as string);

  list2 = list2.filter(function (task) {
    return task !== null;
  });

  localStorage.setItem("list2", JSON.stringify(list2));

  display2();
}

function cut(i: number): void {
  let task = list[i];
  console.log(task);

  list2.push(task);

  list.splice(i, 1);
  localStorage.setItem("list", JSON.stringify(list));

  localStorage.setItem("list2", JSON.stringify(list2));

  display();

  display2();
}

function display2(): void {
  var cat = "";
  for (let i = 0; i < list2.length; i++) {
    cat += `
    <div class="">
<div class="flex">
    <button class="del"  onclick="deleteList2(${i})"><i class="fas fa-trash"></i></button>
    <button class="up" onclick="update2(${i})" ><i class="fas fa-pen"></i></button>
</div>
                         <div class="task-number">
                            <span></span>
                            <small>#001</small>
                        </div>

                        <h3>${list2[i].name}</h3>
                        <p class="gg">${list2[i].desc}</p>
            

                        <div class="priority ${getPriorityClass(list2[i].size)}">
                            <span></span>
                        ${list2[i].size}
                        </div>
                        <div class="task-time">
                            <i class="fa-regular fa-clock"></i>
                            Just now
                        </div>

                        <div class="card-divider"></div>

                        <div class="task-actions">
                            <button class="" onclick="cut2(${i})" >
                            <i class="fa-solid fa-clipboard-list"></i>
                                To Do
                            </button>

                            <button class="complete-btn" onclick="completeTask2(${i})">
                                <i class="fa-solid fa-check"></i>
                                Complete
                            </button>
                        </div>
                     </div>



`;
  }

  pro.innerHTML = cat;
}

let myIndex2: number;

function update2(index: number): void {
  myIndex2 = index;

  title.value = list2[index].name;
  size.value = list2[index].size;
  desc.value = list2[index].desc;

  form.hidden = false;

  (document.querySelector(".updata") as HTMLElement).classList.remove("d-none");
  (document.querySelector(".add") as HTMLElement).classList.add("d-none");
}

edit.addEventListener("click", function (): void {
  let user: Task = {
    name: title.value,
    size: size.value,
    desc: desc.value,
  };

  list2[myIndex2] = user;
  localStorage.setItem("list2", JSON.stringify(list2));
  display2();
  form.hidden = true;
});

function deleteList2(i: number): void {
  list2.splice(i, 1);
  localStorage.setItem("list2", JSON.stringify(list2));
  display2();
}

function cut2(i: number): void {
  let task = list2[i];
  console.log(task);

  list.push(task);

  list2.splice(i, 1);
  localStorage.setItem("list2", JSON.stringify(list2));

  localStorage.setItem("list", JSON.stringify(list));

  display();

  display2();
}

const com = document.querySelector(".com") as HTMLElement;

let list3: Task[];

if (localStorage.getItem("list3") === null) {
  list3 = [];
} else {
  console.log(localStorage.getItem("list3"));
  list3 = JSON.parse((localStorage.getItem("list3") as string) || "[]");

  display3();
}

function completeTask(i: number): void {
  let task = list.splice(i, 1)[0];

  if (!task) return;

  list3 = list3 || [];

  list3.push(task);

  localStorage.setItem("list", JSON.stringify(list));
  localStorage.setItem("list3", JSON.stringify(list3));

  display();
  display3();
}

function display3(): void {
  var cat = "";
  for (let i = 0; i < list3.length; i++) {
    cat += `
    <div class="">
<div class="flex">
    <button class="del"  onclick=" deleteList3(${i}) "><i class="fas fa-trash"></i></button>
    <button class="up" onclick="update3(${i})" ><i class="fas fa-pen"></i></button>
</div>
                         <div class="task-number">
                            <span></span>
                            <small>#001</small>
                        </div>

                        <h3><del>${list3[i].name}</del></h3>
                        <p class="gg">${list3[i].desc}</p>
            

                        <div class="priority ${getPriorityClass(list3[i].size)}">
                            <span></span>
                        ${list3[i].size}
                        </div>
                        <div class="task-time">
                            <i class="fa-regular fa-clock"></i>
                            Just now
                        </div>

                        <div class="card-divider"></div>

                        <div class="task-actions">
                            <button class="" onclick="returnToDo(${i})">
                            <i class="fa-solid fa-clipboard-list"></i>
                                To Do
                            </button>
 <button class="start-btn" onclick="returnToProgress(${i})">
                                <i class="fa-solid fa-play"></i>
                                Start
                            </button>
             
                        </div>
                     </div>



`;
  }

  com.innerHTML = cat;
}

let myIndex3: number;

function update3(index: number): void {
  myIndex3 = index;

  title.value = list3[index].name;
  size.value = list3[index].size;
  desc.value = list3[index].desc;

  form.hidden = false;

  (document.querySelector(".updata") as HTMLElement).classList.remove("d-none");
  (document.querySelector(".add") as HTMLElement).classList.add("d-none");
}

edit.addEventListener("click", function (): void {
  let user: Task = {
    name: title.value,
    size: size.value,
    desc: desc.value,
  };

  list3[myIndex3] = user;
  localStorage.setItem("list3", JSON.stringify(list3));
  display3();
  form.hidden = true;
});

function deleteList3(i: number): void {
  list3.splice(i, 1);
  localStorage.setItem("list3", JSON.stringify(list3));
  display3();
}

function completeTask2(i: number): void {
  let task = list2.splice(i, 1)[0];

  if (!task) return;

  list3.push(task);

  localStorage.setItem("list2", JSON.stringify(list2));
  localStorage.setItem("list3", JSON.stringify(list3));

  display2();
  display3();
}

function returnToDo(i: number): void {
  let task = list3.splice(i, 1)[0];

  if (!task) return;

  list.push(task);

  localStorage.setItem("list3", JSON.stringify(list3));
  localStorage.setItem("list", JSON.stringify(list));

  display3();
  display();
}

function returnToProgress(i: number): void {
  let task = list3.splice(i, 1)[0];

  if (!task) return;

  list2.push(task);

  localStorage.setItem("list3", JSON.stringify(list3));
  localStorage.setItem("list2", JSON.stringify(list2));

  display3();
  display2();
}
