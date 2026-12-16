import express from 'express'
import dotenv from 'dotenv'
import task from './task.js'

dotenv.config()

task()
const PORT=process.env.PORT || 3000

const app=express()


app.listen(PORT,()=>{

    console.log(`server running on http://localhost:${PORT}`)
})