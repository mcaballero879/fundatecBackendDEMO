import express from 'express'
import { 
    deleteExamController, 
    getExamsController, 
    getOneExamController, 
    postExamController, 
    putExamController, 
    definitiveDeleteExamController, 
    updateExamAuthorizationsController 
} from '../controllers/controllerExamen.js'

const routerExamen = express.Router()

routerExamen
    .get("/examenes", getExamsController)
    .get("/examenes/:id", getOneExamController)
    .post("/examenes", postExamController)
    .put("/examenes/:id", putExamController)
    .delete("/examenes/:id", deleteExamController)
    .delete("/examenes/definitivo/:id", definitiveDeleteExamController) 
    .put('/examenes/:id/authorize', updateExamAuthorizationsController) 

export default routerExamen