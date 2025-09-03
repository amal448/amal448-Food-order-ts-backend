import type { Request, Response } from 'express';
import User from '../models/user.js';

const createCurrentUser = async (req: Request, res: Response) => {
    try {
        const { auth0Id } = req.body
        const existingUser = await User.findOne({ auth0Id })
        if (existingUser) return res.status(200).send("user verified")
        const newUser = new User(req.body)
        await newUser.save()
        res.status(201).json({
            message: "Created user Successfully",
            user: newUser.toObject()
        });


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error creating user' })

    }

}
const updateCurrentUser = async (req: Request, res: Response) => {
    try {
        const { name, addressLine1, country, city } = req.body
        const user = await User.findById(req.userId)
        if (!user) return res.status(404).json({ message: "User Not Found" })

        user.name = name;
        user.addressLine1 = addressLine1;
        user.country = country;
        user.city = city;
        await user.save();
        res.send()
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error updating User" })
    }
}
const getCurrentUser = async (req: Request, res: Response) => {
    try {
        const userId = req.userId
        const user = await User.findById({_id:userId})
        if (!user) return res.status(404).json({ message: "User Not Found" })
        res.status(200).json(user )
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something Went Wrong", error })

    }
}

export { createCurrentUser, updateCurrentUser, getCurrentUser }