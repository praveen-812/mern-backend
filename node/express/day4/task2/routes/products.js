
import express from 'express'
import { add, getD, getId } from '../contoller/control.js'

const routes = express.Router();

routes.post("/adddata", add);

routes.get("/getdata",getD);

routes.get("/getid/:userid",getId);

export default routes

//http://localhost:5000/api/product/adddata
//http://localhost:5000/api/product/getdata
