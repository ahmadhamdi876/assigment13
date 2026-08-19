"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.querySelector(".add-btn");
    const modalOverlay = document.getElementById("taskModalOverlay");
    const modalCloseButton = document.querySelector(".modal-close");
    const cancelButton = document.querySelector(".modal-cancel-btn");
    const taskForm = document.getElementById("taskForm");
    const titleInput = document.getElementById("taskTitle");
    const priorityInput = document.getElementById("taskPriority");
    if (!addButton || !modalOverlay || !taskForm) {
        return;
    }
    function openModal() {
        modalOverlay.hidden = false;
        document.body.classList.add("modal-open");
        titleInput.focus();
    }
    function closeModal() {
        modalOverlay.hidden = true;
        document.body.classList.remove("modal-open");
        taskForm.reset();
        priorityInput.value = "medium";
    }
    addButton.addEventListener("click", openModal);
    modalCloseButton.addEventListener("click", closeModal);
    cancelButton.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (event) => {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modalOverlay.hidden === false) {
            closeModal();
        }
    });
    taskForm.addEventListener("submit", (event) => {
        event.preventDefault();
        closeModal();
    });
});
const title = document.querySelector(".title");
const size = document.querySelector(".size");
const date = document.querySelector(".date");
const desc = document.querySelector(".desc");
const add = document.querySelector(".add");
var list;
if (localStorage.getItem("list") === null) {
    list = [];
}
else {
    list = JSON.parse(localStorage.getItem("list")) || [];
    list = list.filter(item => item !== null);
    display();
}
function addTack() {
    let user = {
        name: title.value,
        size: size.value,
        desc: desc.value
    };
    list.push(user);
    localStorage.setItem("list", JSON.stringify(list));
    display();
}
add.addEventListener("click", addTack);
function getPriorityClass(size) {
    if (size === "small") {
        return "priority-small";
    }
    else if (size === "medium") {
        return "priority-medium";
    }
    else if (size === "high") {
        return "priority-hard";
    }
}
function display() {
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
    document.querySelector(".task-card").innerHTML = cat;
}
const del = document.querySelector(".del");
const up = document.querySelector(".up");
function deleteList(i) {
    list.splice(i, 1);
    localStorage.setItem("list", JSON.stringify(list));
    display();
}
let form = document.querySelector(".modal-overlay");
let myIndex;
let currentList = "";
function update(index) {
    myIndex = index;
    currentList = "todo";
    title.value = list[index].name;
    size.value = list[index].size;
    desc.value = list[index].desc;
    form.hidden = false;
    document.querySelector(".updata").classList.remove("d-none");
    document.querySelector(".add").classList.add("d-none");
}
const edit = document.querySelector(".updata");
edit.addEventListener("click", function () {
    let user = {
        name: title.value,
        size: size.value,
        desc: desc.value
    };
    list[myIndex] = user;
    localStorage.setItem("list", JSON.stringify(list));
    display();
    form.hidden = true;
});
const pro = document.querySelector(".pro");
let list2;
if (localStorage.getItem("list2") === null) {
    list2 = [];
}
else {
    list2 = JSON.parse(localStorage.getItem("list2"));
    list2 = list2.filter(function (task) {
        return task !== null;
    });
    localStorage.setItem("list2", JSON.stringify(list2));
    display2();
}
function cut(i) {
    let task = list[i];
    console.log(task);
    list2.push(task);
    list.splice(i, 1);
    localStorage.setItem("list", JSON.stringify(list));
    localStorage.setItem("list2", JSON.stringify(list2));
    display();
    display2();
}
function display2() {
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
let myIndex2;
function update2(index) {
    myIndex2 = index;
    title.value = list2[index].name;
    size.value = list2[index].size;
    desc.value = list2[index].desc;
    form.hidden = false;
    document.querySelector(".updata").classList.remove("d-none");
    document.querySelector(".add").classList.add("d-none");
}
edit.addEventListener("click", function () {
    let user = {
        name: title.value,
        size: size.value,
        desc: desc.value
    };
    list2[myIndex2] = user;
    localStorage.setItem("list2", JSON.stringify(list2));
    display2();
    form.hidden = true;
});
function deleteList2(i) {
    list2.splice(i, 1);
    localStorage.setItem("list2", JSON.stringify(list2));
    display2();
}
function cut2(i) {
    let task = list2[i];
    console.log(task);
    list.push(task);
    list2.splice(i, 1);
    localStorage.setItem("list2", JSON.stringify(list2));
    localStorage.setItem("list", JSON.stringify(list));
    display();
    display2();
}
const com = document.querySelector(".com");
let list3;
if (localStorage.getItem("list3") === null) {
    list3 = [];
}
else {
    console.log(localStorage.getItem("list3"));
    list3 = JSON.parse(localStorage.getItem("list3") || "[]");
    display3();
}
function completeTask(i) {
    let task = list.splice(i, 1)[0];
    if (!task)
        return;
    list3 = list3 || [];
    list3.push(task);
    localStorage.setItem("list", JSON.stringify(list));
    localStorage.setItem("list3", JSON.stringify(list3));
    display();
    display3();
}
function display3() {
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
let myIndex3;
function update3(index) {
    myIndex3 = index;
    title.value = list3[index].name;
    size.value = list3[index].size;
    desc.value = list3[index].desc;
    form.hidden = false;
    document.querySelector(".updata").classList.remove("d-none");
    document.querySelector(".add").classList.add("d-none");
}
edit.addEventListener("click", function () {
    let user = {
        name: title.value,
        size: size.value,
        desc: desc.value
    };
    list3[myIndex3] = user;
    localStorage.setItem("list3", JSON.stringify(list3));
    display3();
    form.hidden = true;
});
function deleteList3(i) {
    list3.splice(i, 1);
    localStorage.setItem("list3", JSON.stringify(list3));
    display3();
}
function completeTask2(i) {
    let task = list2.splice(i, 1)[0];
    if (!task)
        return;
    list3.push(task);
    localStorage.setItem("list2", JSON.stringify(list2));
    localStorage.setItem("list3", JSON.stringify(list3));
    display2();
    display3();
}
function returnToDo(i) {
    let task = list3.splice(i, 1)[0];
    if (!task)
        return;
    list.push(task);
    localStorage.setItem("list3", JSON.stringify(list3));
    localStorage.setItem("list", JSON.stringify(list));
    display3();
    display();
}
function returnToProgress(i) {
    let task = list3.splice(i, 1)[0];
    if (!task)
        return;
    list2.push(task);
    localStorage.setItem("list3", JSON.stringify(list3));
    localStorage.setItem("list2", JSON.stringify(list2));
    display3();
    display2();
}
