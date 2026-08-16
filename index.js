import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getExamsController } from './controllers/controllerExamen.js';
import routerExamen from './routers/routerExamen.js'
import mongoConnection from './config/mongoConnection.js';
import routerUsuarios from './routers/routerUsuarios.js';


dotenv.config(); 
const app = express();
const PORT = process.env.PORT;

// Middlewares
const corsOptions = {
  origin: [
    'https://fundatec-demo.vercel.app',
    'http://localhost:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Responder explícitamente las solicitudes preflight
app.options(/.*/, cors(corsOptions));
app.use(express.json());

// Rutas
app.use("/api/V1",routerExamen)
app.use("/api/V1",routerUsuarios)

app.get('/', (req, res) => {
  res.send('API de Exámenes en Línea funcionando correctamente');
});


app.use("/",(req,res)=>{
    console.log("ruta no encontrada")
    res.status(404).json("ruta no encontrada")
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// MONGO
mongoConnection()