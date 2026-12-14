import { compare } from "bcrypt";
import { create, getByEmail, getById } from "./user.js"
import { UnauthorizedError } from "../errors/unauthorized.js";
import { generateToken } from "../config/jwt.js";

export const login = async (data) => {
    const result = await getByEmail(data.email);

    const check = await compare(data.password, result.password );

    if (!check){
        throw new UnauthorizedError("Invalid credentials");
    }

    const token = await generateToken({userId: result._id, email: result.email});

    return token;
}

export const register = async (data) => {
    const result = await create(data);

    const token = await generateToken({userId: result._id, email: result.email});

    return token;
}

export const getProfile = async (id) => {
    const result = await getById(id);

    return result;
}