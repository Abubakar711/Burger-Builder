import User from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" })
}

export const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "user already existz" })
        }
        const salt = await bcrypt.genSalt(9)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });
        if (user) {
            res.status(200).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });

        } else {
            res.status(400).json({ messgae: "invalid user data" })
        }

    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message || "something went wrong"
        })
    }
}

export const logIn = async (req,res) => {
    try {
        const {email,password} = req.body
        const user = await User.findOne({email})

        if(user && (await bcrypt.compare(password, user.password)))
        {
             res.status(200).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        }
        else{
            res.status(400).json({message: "invalid username or password"})
        }
    } catch (error) {
         res.status(400).json({
            status: false,
            message: error.message || "something went wrong"
        })
    }
}