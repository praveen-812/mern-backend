import express from 'express'
import { add, getdatas} from '../controller/control.js'

//http://localhost:5000/api/students/addata
//http://localhost:5000/api/students/getdata
const routes = express.Router()

routes.post("/addata", add)

 routes.get("/getdata", getdatas)

export default routes