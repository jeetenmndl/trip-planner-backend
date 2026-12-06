import { NotFoundError } from "../errors/notFound.js";
import User from "../models/user.js"

export const create = async (data) => {
    const result = await User.create(data);

    const {password, ...user} = result.toObject();

    return user;
}

export const getAll = async () => {
    const result = await User.find({}, {password: 0});

    return result;
}

export const getByEmail = async (email) => {
    const result = await User.findOne({email});

    if(!result){
        throw new NotFoundError("User not found.");
    }

    return result;
}

export const getById = async (id) => {
    const result = await User.findById(id, {password:0});

    if(!result){
        throw new NotFoundError("User not found.");
    }

    return result;
}

export const update = async (id, data) => {
    const result = await User.findByIdAndUpdate(id, data, {
        returnDocument: "after",
        projection: {password: 0}
    });

    if(!result){
        throw new NotFoundError("User not found.");
    }

    return result;
}

export const deleteById = async (id) => {
    const result = await User.findByIdAndDelete(id);

    if(!result){
        throw new NotFoundError("User not found.");
    }

    return result;
}