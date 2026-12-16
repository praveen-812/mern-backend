import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import studenty from './routes/studenty.js'


dotenv.config()


const app = express()
app.use(cors())

app.use(express.json())




const PORT = process.env.PORT || 3000

app.get("/api/users", (req, res) => {

    console.log(req);
    res.send("all users")
})

app.use("/api/students", studenty)

app.listen(PORT, () => {

    console.log(`server running on http://localhost:${PORT}`)
})

// http://localhost:5000/api/users
// http://localhost:5000/api/students