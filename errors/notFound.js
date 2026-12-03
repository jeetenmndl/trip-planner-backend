export class NotFoundError extends Error {
    constructor(message){
        super(message);
        this.status = 404;
        this.message = message;
        this.name = 'NotFoundError';
    }
}