import { body } from "express-validator";
import { validate } from "./validate.js";
import { ValidationError } from "../errors/validation.js";

export const createTripValidator = [
    body('title')
        .notEmpty()
        .withMessage("Title can not be empty")
        .isString()
        .withMessage("Title must be a string")
        .isLength({max: 40})
        .withMessage("Must be less than 40 characters")
        .trim()
        .escape(),
    body('description')
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('startDate')
        .notEmpty()
        .withMessage("Start date can not be empty")
        .isISO8601()
        .withMessage("Start date must be a valid date"),
    body('endDate')
        .notEmpty()
        .withMessage("End date can not be empty")
        .isISO8601()
        .withMessage("End date must be a valid date")
        .custom((value, {req})=>{
            if( new Date(value) < new Date(req.body.startDate)){
                throw new ValidationError("End date must be after start date");
            }

            return true;
        }),
    body('destinations')
        .notEmpty()
        .withMessage("Destinations can not be empty")
        .isArray({min: 1})
        .withMessage("Must be an array with atleast 1 item"),
    body('budget.total')
        .notEmpty()
        .withMessage("Budget total can not be empty")
        .isNumeric()
        .withMessage("Budget total must be a number")
        .custom((value)=>{
            if (value<0){
                throw new ValidationError("Total budget must be greater then 0.")
            }

            return true;
        }),
    body('budget.spent')
        .optional()
        .isNumeric()    
        .withMessage("Budget spent must be a number"),
    body('budget.expenses')
        .optional()
        .isArray()
        .withMessage("Budget expenses must be an array"),
    validate
]

export const updateTripValidator = [
    body('title')
        .optional()
        .isString()
        .withMessage("Title must be a string")
        .isLength({max: 40})
        .withMessage("Must be less than 40 characters")
        .trim()
        .escape(),
    body('description')
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('startDate')
        .optional()
        .isISO8601()
        .withMessage("Start date must be a valid date"),
    body('endDate')
        .optional()
        .isISO8601()
        .withMessage("End date must be a valid date")
        .custom((value, {req})=>{
            if( new Date(value) < new Date(req.body.startDate)){
                throw new ValidationError("End date must be after start date");
            }

            return true;
        }),
    body('destinations')
        .optional()
        .isArray({min: 1})
        .withMessage("Must be an array with atleast 1 item"),
    body('budget.total')
        .optional()
        .isNumeric()
        .withMessage("Budget total must be a number")
        .custom((value)=>{
            if (value<0){
                throw new ValidationError("Total budget must be greater then 0.")
            }

            return true;
        })
        ,
    body('budget.spent')
        .optional()
        .isNumeric()    
        .withMessage("Budget spent must be a number"),
    body('budget.expenses')
        .optional()
        .isArray()
        .withMessage("Budget expenses must be an array"),
    validate
]