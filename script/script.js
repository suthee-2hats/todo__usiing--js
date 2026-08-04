const todoInput_Btn = document.querySelector(".todo__add-btn");
todoInput_Btn.addEventListener("click",() =>
{
    createNewTodo();
})

function createNewTodo(){
    const todoInput = document.querySelector(".todo__input");
    if(todoInput.value.trim() == ""){
        console.log("entry any value");
        return;
    }


    //get the todo data from the storage or creqate it 
    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    // the form we storing the data 
    const newTodo = {
        id : Date.now(),
        text : todoInput.value,
        completed : false
    }


    todos.push(newTodo);

    localStorage.setItem("todos",JSON.stringify(todos));
    console.log(todoInput.value);
}

