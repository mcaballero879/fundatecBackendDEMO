import { createUserService, getUserService, loginUserService } from "../services/userService.js"

// obtener todos
export const getUserController = async (req, res) => {
    try {
        console.log("llego a getUserController");
        const usuarios = await getUserService();
        return res.status(200).json(usuarios); 
    } catch (e) {
        console.log(`Se produjo un error al obtener usuarios: ${e.message}`);
        return res.status(500).json({
            message: "No se pudieron obtener los usuarios",
            error: e.message
        });
    }
}

// obtener 1
export const getOneUserController = async (req, res) => {
    try {
        // Lógica pendiente para un usuario por ID
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

// Crea un usuario
export const postUserController = async (req, res) => {
    try {
        console.log("Llegó a postUserController");

        const savedUser = await createUserService(req.body);

        return res.status(201).json({
            message: "Usuario creado exitosamente",
            user: savedUser
        });

    } catch (e) {
        console.log(`Se produjo un error: ${e.message}`);

        if (e.message.includes("Faltan campos obligatorios") || e.message.includes("contraseña")) {
            return res.status(400).json({ error: e.message });
        }

        if (e.message === "El DNI ya se encuentra registrado.") {
            return res.status(409).json({ error: e.message }); // 409 Conflict
        }

        return res.status(500).json({ error: e.message });
    }
};

// Login de usuario
export const loginControllerUser = async (req, res) => {
    try {
        console.log("Llegó a loginControllerUser");

        const authenticatedUser = await loginUserService(req.body);

        return res.status(200).json({
            message: "Inicio de sesión exitoso",
            user: authenticatedUser
        });

    } catch (e) {
        console.log(`Se produjo un error en el login: ${e.message}`);
        return res.status(401).json({ error: e.message });
    }
};

// modifica
export const putUserController = async (req, res) => {
    try {
        // Lógica de actualización
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}  

// desabilita
export const deleteUserController = (req, res) => {
    try {
        // Lógica de baneo/desactivación
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

// Elimina
export const definitiveDeleteUserController = (req, res) => {
    try {
        // Lógica de eliminación definitiva
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}