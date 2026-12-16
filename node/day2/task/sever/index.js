import http from 'http'
import dotenv, { config } from 'dotenv'

dotenv.config()


const app=http.createServer()

const PORT=process.env.PORT || 6000

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`)
})