import express from 'express'
import { getdata } from '../controller/studentcont.js';

const routes=express.Router()

routes.get("/postvalue",getdata)


export default routes;

// http://localhost:5000/postvalue