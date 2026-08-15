import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()


const mongoConnection = async () => {
    try {
        // Conectando usando la URI con la base de datos definida

        // console.log(MONGO_URI)
        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        console.log(`MongoDB Conectado: ${conn.connection.host}`)
    } catch (error) {
        console.error(`Error de conexión a MongoDB: ${error.message}`);
        process.exit(1); // Detiene la aplicación si falla la conexión
    }
}

export default mongoConnection