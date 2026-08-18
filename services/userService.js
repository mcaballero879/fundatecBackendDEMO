import { User } from "../models/modelUsuarios.js"
import bcrypt from 'bcrypt'

export const getUserService = async() => {
    try {
        const Users = await User.find();
        return Users;
    } catch (error) {
        throw new Error(error.message);
    }
}

// Obtener 1
// Obtener un usuario por ID
export const getOneUserService = async (id) => {
    try {
        const user = await User.findById(id);
        if (!user) {
            throw new Error("Usuario no encontrado.");
        }
        return user;
    } catch (error) {
        throw new Error(error.message);
    }
};

export const createUserService = async (userData) => {
    const { name, DNI, email, password, role } = userData;

    if (!name || !DNI || !email || !password) {
        throw new Error("Faltan campos obligatorios.");
    }

    // Validación de contraseña de al menos 8 caracteres
    if (password.length < 8) {
        throw new Error("La contraseña debe tener al menos 8 caracteres.");
    }

    const existingUser = await User.findOne({ DNI });
    if (existingUser) {
        throw new Error("El DNI ya se encuentra registrado.");
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new User({
        name,
        DNI,
        email,
        password: hashedPassword,
        role: role || 'student'
    });

    const savedUser = await newUser.save();
    return savedUser;
};

export const loginUserService = async ({ email, DNI, password }) => {
    if (!email || !DNI || !password) {
        throw new Error("Se requiere correo, DNI y contraseña para iniciar sesión.");
    }

    // Buscamos al usuario que coincida tanto con el email como con el DNI
    const user = await User.findOne({ email: email.toLowerCase().trim(), DNI: DNI.trim() });
    if (!user) {
        throw new Error("Credenciales inválidas (Correo o DNI no coinciden).");
    }

    // Comparamos la contraseña plana con el hash guardado en MongoDB
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Credenciales inválidas (Contraseña incorrecta).");
    }

    return user;
};

// Actualizar usuario
export const updateUserService = async (id, userData) => {
    if (userData.password) {
        const saltRounds = 10;
        userData.password = await bcrypt.hash(userData.password, saltRounds);
    }
    const updatedUser = await User.findByIdAndUpdate(id, userData, { new: true, runValidators: true });
    if (!updatedUser) throw new Error("Usuario no encontrado");
    return updatedUser;
};
// Eliminar usuario definitivamente
export const deleteDefinitiveService = async (id) => {
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) throw new Error("Usuario no encontrado");
    return deletedUser;
};