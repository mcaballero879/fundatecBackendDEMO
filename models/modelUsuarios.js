import mongoose from 'mongoose';
import bcrypt from 'bcrypt'

// Definición del esquema de usuario
const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    DNI:{
        type: String, 
        required: true, 
        trim: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true,
        trim: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    role: { 
        type: String, 
        default: 'student', // Puede ser student, teacher, admin, etc.
        enum: ['student', 'teacher', 'admin'] 
    }
}, {
    timestamps: true // Agrega automáticamente createdAt y updatedAt
});

// Creación y exportación del modelo User basado en el esquema
export const User = mongoose.model('User', userSchema);