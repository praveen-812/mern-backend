import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import product from './routes/products.js'
dotenv.config()
const app = express()

app.use(cors())

app.use(express.json())





app.use("/api/product", product)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`)
})


//http://localhost:5000/api/user
//http://localhost:5000/api/product