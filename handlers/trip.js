import { Router } from "express";
import { createTripValidator } from "../validators/trip";
import { create } from "../services/trip";

export const TRIP_ROUTER = Router();

TRIP_ROUTER.post("/", createTripValidator, async (req, res, next)=>{

    try{
        const trip = await create({...req.body, user: req.user});
        res.status(201).json(trip);
    }
    catch(e){
        console.log(e);
        next(e);
    }

} )