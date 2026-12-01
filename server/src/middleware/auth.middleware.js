import userModel from "../models/user.model.js";
import jwt from 'jsonwebtoken'

export async function IdentifyUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(404).json({
            message: 'Access Token Not Found',
            success: false
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
        
    } catch (error) {
        return res.status(500).json({
            message: "Unauthorized Access",
            success: false
        })
    }
}