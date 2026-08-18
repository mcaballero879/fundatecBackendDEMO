import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
    id: { type: String, required: true },
    text: { type: String, required: true }
});

const questionSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    text: { type: String, required: true },
    options: [optionSchema],
    correct: { type: String, required: true }
});

const examSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subject: { type: String, required: true },  
    grade: { type: String, required: true },    
    durationMinutes: { type: Number, default: 30 },
    isActive: { type: Boolean, default: true },
    authorizedStudents: [{ type: String }],
    teacherEmail: { type: String }, // Control de qué profesor creó/gestiona el examen
    questions: [questionSchema]              
}, {
    timestamps: true 
});

export const Exam = mongoose.model('Exam', examSchema);