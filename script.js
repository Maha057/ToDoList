let btn = document.getElementById("btn");
let input = document.getElementById("input");
let contentDiv = document.getElementById("todolist");

function addtodo(text,id){

let item = document.createElement("div");
item.className = "todo-item";

let para = document.createElement("p");
para.textContent = text;

let checkbox = document.createElement("input");
checkbox.type = "checkbox";

let del = document.createElement("span");
del.innerHTML = "🗑️";
del.className = "delete";

del.addEventListener("click", async ()=>{

await fetch(`http://localhost:3000/tasks/${id}`,{
method:"DELETE"
});

item.remove();

});

item.appendChild(checkbox);
item.appendChild(para);
item.appendChild(del);

contentDiv.appendChild(item);

input.value = "";
}

btn.addEventListener("click", async ()=>{

let text = input.value;

if(text.trim()==="") return;

let res = await fetch("http://localhost:3000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({text})
});

let data = await res.json();

addtodo(data.text,data._id);

});

window.onload = async ()=>{

let res = await fetch("http://localhost:3000/tasks");

let tasks = await res.json();

tasks.forEach(task=>{
addtodo(task.text,task._id);
});

};

input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        btn.click();
    }
});