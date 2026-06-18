const express = require("express")
const movieRouter=require("./router/movieRouter")
const bookingRouter=require("./router/bookingRouter")
const { default: z } = require("zod")
require("dotenv").config()

const { DB }=require("./db/memoryDb")


const app = express()
const PORT = process.env.PORT || 3000

let user_id = 0;

const userSchema = z.object({
    username: z.string().max(20).min(5),
    password: z.string().min(8).max(20)
})

app.use(express.json())
app.post("/signup", (req, res) => {
    const body = req.body
    const response = userSchema.safeParse(body)
    console.log(response.error)
    if (!response.success) {
        return res.status(400).json({
            success: false,
            message: "invalid input!"
        })
    }
    const user_obj = {
        id: user_id++,
        username: response.data.username,
        password: response.data.password,
    }
    DB.USERS.push(user_obj)
    return res.status(200).json({
        success: true,
        message: "Profile created!",
        user_id: user_obj.id
    })
})

app.post("/signin", (req, res) => {
    const body = req.body
    const response = userSchema.safeParse(body)
    if (!response.success) {
        return res.status(400).json({
            success: false,
            message: "invalid input!"
        })
    }
    const user = DB.USERS.find((user) => user.username == response.data.username && user.password == response.data.password)
    if (user.length == 0) {
        return res.status(400).json({
            success: false,
            message: "user not found!"
        })
    }
    const token = Math.random().toString()
    user['token'] = token
    return res.status(200).json({
        success: true,
        message: "Signin successful",
        token: token
    })
})

app.use("/movie",movieRouter)
app.use("/booking",bookingRouter)

app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
})
