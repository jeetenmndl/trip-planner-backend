export class ValidationError extends Error {
    constructor(message, errors = []){
        super(message);
        this.status = 400;
        this.message = message;
        this.errors = errors;
        this.name = 'ValidationError';
    }
}