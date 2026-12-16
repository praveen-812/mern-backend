
import express from 'express'
import { add } from '../contoller/control.js'

const routes = express.Router()

routes.post("/adddata", add)

export default routes

//http://localhost:5000/api/user/product/adddata