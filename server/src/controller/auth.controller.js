import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        const { name, email } = req.body;

        const isUserExist = await userModel.findOne({ email });
        if (isUserExist) {
            return res.status(409).json({
                message: "User already exist",
                success: false
            })
        }


        const user = await userModel.create({
            name,
            email
        })

        const token = jwt.sign({
            userId: user._id,
            email: user.email
        }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });

        res.cookie('token', token)

        return res.status(201).json({
            message: 'User created successfully',
            success: true,
            user
        })


    } catch (error) {
        console.log("Error in user registration : ", error)
        return res.status(500).json({
            message: "Failed in user registration, try after some time ..",
            success: false,
            error: error
        })
    }
}

const login = async (req, res) => {
    try {
        const { email } = req.body

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: "User does not exist",
                success: false
            });
        }

        const token = jwt.sign({
            userId: user._id,
            email: user.email
        }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });

        res.cookie('token', token)

        return res.status(200).json({
            message: "User logged in successfully",
            success: true,
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed in user login, try after some time ..',
            success: false,
            error: error
        })
    }
}

const getMe = async (req, res) => {
    try {
        const { userId } = req.user

        const user = await userModel.findById(userId);

        if (!user) {
            return res.staus(404).json({
                message: "User Not found",
                success: false
            })
        }

        return res.status(200).json({
            message: "User found successfully",
            success: true,
            user: user
        })
        
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to get user',
            success: false,
            error: error
        })
    }
}

export default {
    register,
    login,
    getMe
}