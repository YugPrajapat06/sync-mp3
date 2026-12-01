import {body, validationResult} from 'express-validator';

export function validate(req, res, next){
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({errors : error.array()});
    }
    next();
}

export const registerValidator = [
    
    body('email')
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid email address"),

    body('name')
        .trim()
        .notEmpty().withMessage("Name is required")
        .isLength({min: 3}).withMessage("Name must be at least 3 characters long"),
        
    validate
]

export const loginValidator = [
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email"),

    validate
];
