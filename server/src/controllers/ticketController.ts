import {Request, Response} from "express";
import Ticket from "../models/Ticket";

export const getTickets = async (req: Request, res: Response) => {
    const tickets = await Ticket.find();
    res.json(tickets)
};

export const createTicket = async (req: Request, res: Response) =>{
    const {title, description} = req.body;
    const ticket = new Ticket({title, description});
    await ticket.save();
    res.status(201).json(ticket);
};