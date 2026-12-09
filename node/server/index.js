
import http from 'http'
import {Work,show} from './process/Work.js'
import { greet } from './process/Greet.js'
import {even} from './process/evenorodd.js'
import { multiple, sub } from './process/multiple.js'
const port =5000
const app=http.createServer()

console.log(show("Welcome to Node.js!"))
console.log(Work(10,20))
console.log(greet("arun!"))
console.log(even(7))
console.log(multiple(8,3))
console.log(sub(8,3))

app.listen(port,()=>{
    console.log(`server run on http://localhost:${port}`)
})
