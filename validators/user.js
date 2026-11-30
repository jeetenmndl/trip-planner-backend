import { body } from "express-validator";

const createUserValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name can not be empty")
        .isAlpha()
        .withMessage("Name can only contain letters")
        .trim()
        .escape(),
    body('address')
        .optional()
        .isString()
        .withMessage("Address must be a string")
        .trim()
        .escape(),
    body('password')
        .notEmpty()
        .withMessage("Password can not be empty")
        .isLength({min: 8})
        .withMessage("Password must be at least 8 characters"),
    body('email')
        .notEmpty()
        .withMessage("Email can not be empty")
        .isEmail()
        .withMessage("Email must be a valid email address")
        
]