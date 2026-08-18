import { 
    createExamService, 
    updateExamService, 
    getExamService, 
    getOneExamService, 
    toggleStudentAuthorizationService, 
} from "../services/examService.js"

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
        // Se espera que el body o headers envíen la info del usuario logueado (role, subject, email)
        const { userRole, userSubject, userEmail, ...examData } = req.body;
        
        const savedExam = await createExamService(examData, userRole, userSubject, userEmail);
        return res.status(201).json({
            message: "Examen creado exitosamente en la base de datos",
            exam: savedExam
        });
    } catch (e) {
        console.error("Error detallado en postExamController:", e);

        if (e.message.includes("Faltan campos obligatorios") || e.message.includes("No puedes crear")) {
            return res.status(400).json({ error: e.message });
        }

        return res.status(500).json({ 
            error: "Error en postExamController", 
            detalle: e.message 
        });
    }
};

export const putExamController = async (req, res) => {
    try {
        const { id } = req.params;
        const { userRole, userSubject, ...updateData } = req.body;

        const updatedExam = await updateExamService(id, updateData, userRole, userSubject);
        return res.status(200).json({
            message: "Examen actualizado exitosamente",
            exam: updatedExam
        });
    } catch (e) {
        if (e.message.includes("no encontrado") || e.message.includes("No tienes permisos")) {
            return res.status(403).json({ error: e.message });
        }
        return res.status(500).json({ error: "Error en putExamController" });
    }
};

export const deleteExamController = async (req, res) => {
    try {
        const { id } = req.params;
        const { role, subject } = req.query; 

        const result = await deleteExamService(id, role, subject);
        return res.status(200).json({ message: "Examen deshabilitado exitosamente", exam: result });
    } catch (e) {
        if (e.message.includes("permisos") || e.message.includes("no encontrado")) {
            return res.status(403).json({ error: e.message });
        }
        return res.status(500).json({ error: "error en deleteExamController", detalle: e.message });
    }
}

export const definitiveDeleteExamController = async (req, res) => {
    try {
        const { id } = req.params;
        const { role, subject } = req.query;

        const result = await definitiveDeleteExamService(id, role, subject);
        return res.status(200).json(result);
    } catch (e) {
        if (e.message.includes("permisos") || e.message.includes("no encontrado")) {
            return res.status(403).json({ error: e.message });
        }
        return res.status(500).json({ error: "error en definitiveDeleteExamController", detalle: e.message });
    }
}

export const updateExamAuthorizationsController = async (req, res) => {
    try {
        const { id } = req.params; 
        const { studentEmail, authorize, userRole, userSubject } = req.body; 

        const updatedExam = await toggleStudentAuthorizationService(id, studentEmail, authorize, userRole, userSubject);

        return res.status(200).json({
            message: "Autorizaciones del examen actualizadas exitosamente",
            exam: updatedExam
        });
    } catch (e) {
        return res.status(500).json({ error: e.message || "Error al actualizar autorizaciones" });
    }
};