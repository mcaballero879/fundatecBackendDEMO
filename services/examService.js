import { Exam } from '../models/modelExamen.js';

// Obtener todos o filtrados por subject y grade
export const getExamService = async (filters = {}) => {
    try {
        const query = {};
        
        if (filters.subject) query.subject = filters.subject;
        if (filters.grade) query.grade = filters.grade;

        // AQUÍ ESTÁ LA CLAVE: 
        // Si el rol que consulta es un estudiante, exigimos que su correo esté en el array authorizedStudents
        if (filters.role === 'student') {
            if (!filters.email) {
                return []; // Si no viene el email, no devolvemos ningún examen
            }
            query.authorizedStudents = filters.email; 
        }

        const exams = await Exam.find(query);
        return exams;
    } catch (error) {
        throw new Error(error.message);
    }
};

// Obtener 1 por ID
export const getOneExamService = async (id) => {
    try {
        const exam = await Exam.findById(id);
        return exam;
    } catch (error) {
        throw new Error(error.message);
    }
};

// Crear examen 
export const createExamService = async (examData) => {
    const { title, durationMinutes, subject, grade, questions } = examData;

    if (!title || !questions || !subject || !grade) {
        throw new Error("Faltan campos obligatorios: title, subject, grade y questions son requeridos.");
    }

    const newExam = new Exam({
        title,
        subject,
        grade,
        durationMinutes: durationMinutes || 30,
        questions: questions.map((q, index) => ({
            id: q.id || index + 1,
            text: q.text,
            options: q.options,
            correct: q.correct
        }))
    });

    const savedExam = await newExam.save();
    return savedExam;
};

// Actualizar examen
export const updateExamService = async (id, updateData) => {
    const existingExam = await Exam.findById(id);
    if (!existingExam) {
        throw new Error("Examen no encontrado para actualizar");
    }

    const updatedExam = await Exam.findByIdAndUpdate(id, updateData, { 
        new: true, 
        runValidators: true 
    });

    return updatedExam;
};

// autorizar examenes
export const toggleStudentAuthorizationService = async (examId, studentEmail, authorize) => {
    const exam = await Exam.findById(examId);
    if (!exam) throw new Error("Examen no encontrado");

    if (authorize) {
        // Agregamos el correo si no está ya presente
        if (!exam.authorizedStudents.includes(studentEmail)) {
            exam.authorizedStudents.push(studentEmail);
        }
    } else {
        // Quitamos el correo de la lista de autorizados
        exam.authorizedStudents = exam.authorizedStudents.filter(email => email !== studentEmail);
    }

    await exam.save();
    return exam;
};