function renderTodo(todoData){
    const todo=document.getElementById("todo")
        const taskElement=document.createElement("div")
        taskElement.className="p-2 bg-black m-1 rounded-sm flex justify-between"
        taskElement.id=`todo-${todoData.id}`

        const pElement=document.createElement("p")
        pElement.innerHTML=todoData.todo
        if(todoData.isCompleted){
            pElement.className='text-white line-through'
        }else{
            pElement.className='text-white'
        }

        const deleteButton=document.createElement("button")
        deleteButton.onclick=()=>deleteTodo(todoData.id)
        deleteButton.innerHTML="Delete"
        deleteButton.className='bg-white p-1 rounded-sm'

        const doneButton=document.createElement("button")
        doneButton.onclick=()=>markTodo(todoData.id)
        doneButton.innerHTML="Done"
        doneButton.className='bg-white p-1 rounded-sm'


        const secondDiv=document.createElement('div')
        secondDiv.className='flex gap-1'
        secondDiv.appendChild(deleteButton)
        secondDiv.appendChild(doneButton)

        taskElement.appendChild(pElement)
        taskElement.appendChild(secondDiv)
        todo.appendChild(taskElement)
}
async function addTodo(){
    const input=document.getElementById("todo-in")
    const value=input.value

    if(value.trim().length<2) return 
    const response=await fetch("http://localhost:3000/todo",{
        method:"POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            todo:value
        })
    }
    )
    const json=await response.json()
    if(json.success) renderTodo(json.todo)
    input.value=""
}

async function fetchTodo(){
    const response=await fetch("http://localhost:3000/todos")
    const json=await response.json()
    const todos=json.todos
    const todoDiv=document.getElementById("todo")
    todos.map((todo)=>{
        renderTodo(todo)
        console.log(todo)
    })
}
async function deleteTodo(id){
    const response=await fetch(`http://localhost:3000/todo/${id}`,
        {
            method:"DELETE",
        }
    )
    const json=await response.json()
    if(json.success){
        const taskDiv=document.getElementById(`todo-${id}`)
        const todoDiv=document.getElementById("todo")
        todoDiv.removeChild(taskDiv)
    }
}
async function markTodo(id){
    const response=await fetch(`http://localhost:3000/complete/${id}`,
        {
            method:"PUT",
        }
    )
    const json=await response.json()
    if(json.success){
        const taskDiv=document.getElementById(`todo-${id}`)
        const todoDiv=document.getElementById("todo")
        
        const pElement=todoDiv.querySelector("p")
        pElement.className='text-white line-through'
    }
}
fetchTodo()