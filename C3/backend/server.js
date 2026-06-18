const express=require('express')
const path=require("path")
require("dotenv").config()

const app=express()
const PORT=process.env.PORT||3000

let todos=[]
app.use(express.json())
app.use(express.static(path.join(__dirname,"..","frontend")))

app.get("/",(req,res)=>{
    const filename=path.join(__dirname,"..","frontend","index.html")
    res.sendFile(filename)
})

app.post("/todo",(req,res)=>{
    const todo=req.body.todo
    if(!todo) return res.status(400).json({
        success:false,
        message:"todo not-found!"
    })
    const todoTask={
        id:todos.length,
        todo:todo,
        isCompleted:false
    }
    todos.push(todoTask)
    return res.status(200).json({
        success:true,
        message:"todo added!",
        todo:todoTask
    })
})

app.get("/todos",(req,res)=>{
    return res.status(200).json({
        success:true,
        todos:todos
    })
})

app.delete("/todo/:id",(req,res)=>{
    const id=req.params.id
    if(!id) return res.status(400).json({
        success:false,
        message:"todo not-found!"
    })
    todos=todos.filter((todo)=> todo.id!=id)
    return res.status(400).json({
        success:true,
        message:"task deleted!"
    })
})

app.put("/todo/:id",(req,res)=>{
    const id=req.params.id
    if(!id) return res.status(400).json({
        success:false,
        message:"todo not-found!"
    })
    const todo=todos.find((todo)=> todo.id==id)
    if(!todo) return res.status(400).json({
        success:false,
        message:"task not-found!"
    })
    const body=req.body.todo
    todo['todo']=body
    return res.status(200).json({
        success:true,
        message:"Task updated!"
    })
})

app.put("/complete/:id",(req,res)=>{
    const id=req.params.id
    if(!id) return res.status(400).json({
        success:false,
        message:"todo not-found!"
    })
    const todo=todos.find((todo)=> todo.id==id)
    if(!todo) return res.status(400).json({
        success:false,
        message:"task not-found!"
    })
    todo.isCompleted=true
    return res.status(200).json({
        success:true,
        message:"Task updated!"
    })
})

app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`)
})