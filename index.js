// Variables 
 // var , let, const,(Research most asked question)

// let ans = 4+5;
// ans = 7*3;

// const result = 5+8;
// result = 90 + 80;

//  console.log(result)


// five real world example of Var ,let and const

// To Do App (CRUD Opetion)
// Array[{{},{}}]


// Weather APP
// Api integration JSON fetch promise cb

const input = document.getElementById('input');
const addBtn = document.getElementById('add');
const clearBtn = document.getElementById('clear-btn');
const ul = document.getElementById('ul');

//creating a array based database 
let listArr = [];


function renderlist(){
    ul.innerHTML = '';

    listArr.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('li');

        //creating container label
        const label = document.createElement('label')
        label.className = 'custom-checkbox';

        //creating a checkbox
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox';
        checkbox.checked = item.completed;
        checkbox.classList.add('checkbox')
        checkbox.onclick = () => toggleStatus(index);

        //create the visual span for custom checkbox
        const checkmark = document.createElement('span');
        checkmark.className = 'checkmark';

        //creating span text logic
        const span = document.createElement('span');
        span.textContent = item.text;

        if(item.completed){
            span.style.textDecoration = 'line-through';
        }

        //creating a delete button
        const del = document.createElement('button');
        del.innerText = 'Delete';
        del.onclick = () => deleteText(index);
        del.classList.add('button');

        ul.appendChild(li);
        li.appendChild(label);
        label.appendChild(checkbox);
        label.appendChild(checkmark);
        label.appendChild(span);
        li.appendChild(del);
    });
};

function toggleStatus(index){
    listArr[index].completed = !listArr[index].completed;
    renderlist();
    saveToStorage();
    console.log(listArr[index].completed );
}

function deleteText(index){
    listArr.splice(index, 1);
    saveToStorage();
    console.log(listArr);
    renderlist();
}

function add(){
    if(input.value.trim() != ''){
  listArr.push({text: input.value, completed: false});
  input.value = '';
  saveToStorage();
  renderlist();
  console.log(listArr);
    }
}

function clearAll(){
    listArr.length = 0;
    renderlist();
    saveToStorage();
}

function saveToStorage(){
    localStorage.setItem('myToDoList', JSON.stringify(listArr));
}

function loadFromStorage(){
    const saved = localStorage.getItem('myToDoList');
    if(saved){
        listArr = JSON.parse(saved);
        renderlist();
    }
}

loadFromStorage();
addBtn.addEventListener('click', add);
clearBtn.addEventListener('click', clearAll);
