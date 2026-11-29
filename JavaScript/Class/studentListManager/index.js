const addBtn = document.querySelector(".add");
const total = document.querySelector("#count");
const list = document.querySelector(".list-contaier"); // Note: Check if container is misspelled in your HTML too!

const ul = document.createElement("ul");
list.appendChild(ul); 

let count = 0;
let name = [];

function renderList() {
  ul.innerHTML = ""; 
  total.innerText = name.length; 

  name.forEach((studentName, index) => {
    const li = document.createElement("li");
    li.style.color = "red";
    li.classList.add("student-style");
    li.innerText = studentName + " ";

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.style.marginRight = "5px";
    
    editBtn.addEventListener("click", () => {
      const newName = prompt("Edit student name:", studentName);
      if (newName && newName.trim() !== "") {
        name[index] = newName.trim(); 
        renderList();
      }
    });

    const Rbtn = document.createElement("button");
    Rbtn.innerText = "Remove";
    Rbtn.style.marginLeft = "5px";
    Rbtn.style.backgroundColor  = "red"
    const div = document.createElement("div")
    div.appendChild(editBtn)
    div.appendChild(Rbtn)
    li.appendChild(div)
    ul.appendChild(li);
    
    Rbtn.addEventListener("click", () => {
      name.splice(index,1)
      renderList(); 
    });

   
  });
}


addBtn.addEventListener("click", () => {
  const inputEl = document.getElementById("name");
  const name_val = inputEl.value;
  
  if (name_val.trim() === "") return; 

  name.push(name_val.trim());
  renderList(); 

  inputEl.value = ""; 
});




// const addBtn = document.querySelector(".add");
// const total = document.querySelector("#count");
// const list = document.querySelector(".list-contaier");

// const ul = document.createElement("ul");
// list.appendChild(ul); 

// let count = 0;
// let name = [];

// addBtn.addEventListener("click", () => {
//   const name_val = document.getElementById("name").value;
  
//   if (name_val.trim() === "") return; 

//   name.push(name_val);
//   count++;
//   total.innerText = count;

//   ul.innerHTML = ""; 

//   for (let n of name) {
//     const li = document.createElement("li");
//     li.style.color = "red"
//     li.classList.add("student-style")
//     li.innerText = n;
//     const Rbtn = document.createElement("button")
//     Rbtn.innerText = "Remove"
//     Rbtn.style.gap = "10px"
//     const editBtn = document.createElement("button")
//     editBtn.innerText = "Edit"
//     li.appendChild(editBtn)
//     li.appendChild(Rbtn)
//     ul.appendChild(li);
//   }
//   Rbtn.addEventListener("click",()=>{
//     li.remove()
//   })

//   document.getElementById("name").value = ""; 
// });

