// let userInp = document.getElementById('addCard')
// let button = document.getElementById('btn')
// let todo = document.getElementById('list')

// userInp.addEventListener('click',()=>{
//     userInp.innerHTML +=  `<input type="text" value="${userInp.value}">`
// })




// gtp code
// elements from your HTML
const addCardBtn = document.getElementById('addCard');    // + Add Task div
const btnInp = document.querySelector('.btn-Inp');       // container that already wraps addCard and #list
const todoList = document.getElementById('list');        // <ul id="list">

addCardBtn.addEventListener('click', () => {
  // prevent multiple input boxes
  if (btnInp.querySelector('.input-area')) return;

  // hide the "+ Add Task" text (but keep space if you want)
  addCardBtn.style.display = 'none';

  // create input-area wrapper
  const inputArea = document.createElement('div');
  inputArea.className = 'input-area';

  // create input
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = '+ Add task';
  input.className = 'task-input';
  input.autofocus = true;

  // create add and cancel buttons
  const addBtn = document.createElement('button');
  addBtn.className = 'add-btn';
  addBtn.textContent = 'Add card';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'cancel-btn';
  cancelBtn.textContent = '✕';

  // assemble and insert before the list (inside .btn-Inp)
  inputArea.appendChild(input);
  const btnRow = document.createElement('div');
  btnRow.className = 'input-buttons';
  btnRow.appendChild(addBtn);
  btnRow.appendChild(cancelBtn);
  inputArea.appendChild(btnRow);

  // insert inputArea just before the #list element
  btnInp.insertBefore(inputArea, todoList);

  // focus the input
  input.focus();

  // add task handler
  function addTask() {
    const value = input.value.trim();
    if (!value) return; // do nothing on empty
    const li = document.createElement('li');
    li.className = 'task-card';
    li.textContent = value;
    todoList.appendChild(li);

    // cleanup
    inputArea.remove();
    addCardBtn.style.display = 'block';
  }

  // cancel handler
  function cancel() {
    inputArea.remove();
    addCardBtn.style.display = 'block';
  }

  // events
  addBtn.addEventListener('click', addTask);
  cancelBtn.addEventListener('click', cancel);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
    if (e.key === 'Escape') cancel();
  });
});




