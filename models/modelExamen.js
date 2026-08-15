import mongoose from 'mongoose';

// Sub-esquema para las opciones de cada pregunta
const optionSchema = new mongoose.Schema({
    id: { type: String, required: true },
    text: { type: String, required: true }
});

// Sub-esquema para las preguntas
const questionSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    text: { type: String, required: true },
    options: [optionSchema], // Array de opciones (ej: a, b, c, d)
    correct: { type: String, required: true } // Opción correcta (ej: 'b')
});

// Esquema principal del Examen
const examSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subject: { type: String, required: true },  // Materia
    grade: { type: String, required: true },    // Grado
    durationMinutes: { type: Number, default: 30 },
    isActive: { type: Boolean, default: true },
    authorizedStudents: [{ type: String }],
    questions: [questionSchema]                 // Array de preguntas
}, {
    timestamps: true // Agrega createdAt y updatedAt automáticamente
});

export const Exam = mongoose.model('Exam', examSchema);