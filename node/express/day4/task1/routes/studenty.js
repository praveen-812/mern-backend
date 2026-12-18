import express from 'express'
import { add, deletedata, getbuyid, getdatas} from '../controller/control.js'

//http://localhost:5000/api/students/addata
//http://localhost:5000/api/students/getdata
//http://localhost:5000/api/students/getbyid/
const routes = express.Router()

routes.post("/addata", add)

routes.get("/getdata", getdatas)
routes.get("/getbyid/:userid",getbuyid)

routes.delete("/id",deletedata)
    



export default routes