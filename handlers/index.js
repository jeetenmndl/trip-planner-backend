import { Router } from "express";
import { USER_ROUTER } from "./user";


const HANDLERS = Router();

HANDLERS.use("/users", USER_ROUTER );

export default HANDLERS;