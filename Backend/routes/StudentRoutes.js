import express from "express";
import {createstd, findstd,findstdbyId,updated,deletestd} from "../controller/StudentController.js";

const router = express.Router();

router.post("/create", createstd); // http://localhost:4000/api/student/create
router.get("/find", findstd); // http://localhost:4000/api/student/find
router.get("/find/:id", findstdbyId);// http://localhost:4000/api/student/find/id
router.put("/update/:id", updated); // http://localhost:4000/api/student/update/id
router.delete("/delete/:id", deletestd); // http://localhost:4000/api/student/delete/id

export default router


