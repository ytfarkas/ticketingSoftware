import {Request, Response} from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
import Users from "../models/Users"

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export const registerUser = async (req: Request, res: Response) => {
    try {
        const {name, email, password} = req.body;

        //Does user exist?
        const existingUser = await Users.findOne({ email });
        if (existingUser) return res.status(400).json({message: "user already exists"});


        //Hash the password
        const hashedPass = await bcrypt.hash(password, 10);

        //Add new user
        const user = new Users({name, email, hashedPass});
        await user.save();

        res.status(201).json({message: "new user created"});


    } catch (error){
        res.status(500).json({message: "regristration failed, please try again", error});

    }
};


//Login
export const loginUser = async (req: Request, res: Response) =>{
    try{
        const {email, password} = req.body;

        //Does User Exist?
         const existingUser = await Users.findOne({ email });
        if (!existingUser) return res.status(400).json({message: "user does not exist"});
        
        //check password
        const correctPass = await bcrypt.compare(password, existingUser.password);
        if (!correctPass) return res.status(400).json({message: "invalid password" });

        //sign JWT
        const token = jwt.sign({ id: existingUser._id }, JWT_SECRET, { expiresIn: "1h" });

        res.json({message: "Login Success", token})

    } catch(error){
        res.status(500).json({message: "login failed", error})
    }
};

