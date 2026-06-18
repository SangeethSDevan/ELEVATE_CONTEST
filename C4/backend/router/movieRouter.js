const express=require("express")
const { DB }=require("../db/memoryDb")

const router=express.Router()

router.get("/",(req,res)=>{
    return res.status(200).json({
        success:true,
        data:DB.MOVIES
    })
})
    .get("/:movieId",(req,res)=>{
        const movieId=req.params.movieId
        const movie=DB.MOVIES.find((movie)=>movie.id==movieId)
        if(!movie){
            return res.status(404).json({
                success: false,
                message: "movieId not-found!"
            })
        }
        return res.status(200).json({
            success:true,
            data:movie
        })
    })
    .get("/:movieId/shows",(req,res)=>{
        const movieId=req.params.movieId
        const movie=DB.MOVIES.find((movie)=>movie.id==movieId)
        if(!movie){
            return res.status(404).json({
                success: false,
                message: "movieId not-found!"
            })
        }
        return res.status(200).json({
            success:true,
            data:movie.shows
        })
    })

module.exports=router