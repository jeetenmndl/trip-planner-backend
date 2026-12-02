import { validationResult } from "express-validator"
import { ValidationError } from "../errors/validation";


export const validate = (req, res, next)=>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return next(new ValidationError("Validation failed", errors.array() ));
    }

    next();
}