import express from 'express'
import { getUserController, getOneUserController, postUserController, putUserController, deleteUserController, definitiveDeleteUserController, loginControllerUser } from '../controllers/controllerUsuarios.js'


const routerUsuarios = express.Router()


routerUsuarios
.get("/usuarios",getUserController )
.get("/usuarios/:id",getOneUserController )
.post("/usuarios/",postUserController)
.post("/usuarios/login", loginControllerUser)
.put("/usuarios/:id",putUserController)
.delete("/usuarios/:id",deleteUserController)
.delete("/usuarios/definitivo/:id",definitiveDeleteUserController)

export default routerUsuarios