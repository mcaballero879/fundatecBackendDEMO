import { createExamService, updateExamService, getExamService, getOneExamService, toggleStudentAuthorizationService } from "../services/examService.js"

export const getExamsController = async (req, res) => {
    try {
        const { subject, grade, role, email } = req.query;
        
        const filters = { subject, grade, role, email };

        const exams = await getExamService(filters);
        return res.status(200).json(exams); 
    } catch (e) {
        return res.status(500).json({ error: "Error en getExamsController" });
    }
}

export const getOneExamController = async (req, res) => {
    try {
        const { id } = req.params;
        const exam = await getOneExamService(id);
        if (!exam) {
            return res.status(404).json({ error: "No hay exámenes disponibles con el ID proporcionado" });
        }
        return res.status(200).json(exam); 
    } catch (e) {
        return res.status(500).json({ error: "error en getOneExamController" });
    }
}

export const postExamController = async (req, res) => {
    try {
        const savedExam = await createExamService(req.body);
        return res.status(201).json({
            message: "Examen creado exitosamente en la base de datos",
            exam: savedExam
        });
    } catch (e) {
        if (e.message.includes("Faltan campos obligatorios")) {
            return res.status(400).json({ error: e.message });
        }
        return res.status(500).json({ error: "Error en postExamController" });
    }
};

export const putExamController = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedExam = await updateExamService(id, req.body);
        return res.status(200).json({
            message: "Examen actualizado exitosamente",
            exam: updatedExam
        });
    } catch (e) {
        if (e.message === "Examen no encontrado para actualizar") {
            return res.status(404).json({ error: e.message });
        }
        return res.status(500).json({ error: "Error en putExamController" });
    }
};

export const deleteExamController = async (req, res) => {
    try {
        return res.status(200).json({ message: "Examen deshabilitado" });
    } catch (e) {
        return res.status(500).json({ error: "error en deleteExamController" });
    }
}

export const definitiveDeleteExamController = async (req, res) => {
    try {
        return res.status(200).json({ message: "Examen eliminado definitivamente" });
    } catch (e) {
        return res.status(500).json({ error: "error en definitiveDeleteExamController" });
    }
}

export const updateExamAuthorizationsController = async (req, res) => {
    try {
        const { id } = req.params; // ID del examen
        const { studentEmail, authorize } = req.body; // Email del alumno y acción (true para dar acceso, false para quitar)

        const updatedExam = await toggleStudentAuthorizationService(id, studentEmail, authorize);

        return res.status(200).json({
            message: "Autorizaciones del examen actualizadas exitosamente",
            exam: updatedExam
        });
    } catch (e) {
        return res.status(500).json({ error: e.message || "Error al actualizar autorizaciones" });
    }
};