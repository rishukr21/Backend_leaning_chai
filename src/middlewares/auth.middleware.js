/*
    ================= JWT AUTHENTICATION MIDDLEWARE =================

    Is middleware ka purpose access token verify karna,
    authenticated user ko database se fetch karna aur
    protected routes ko unauthorized access se bachana hai.
*/

import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyJWT = asyncHandler(async(req, res, next) => {
    try {
        /*
            Step 1: Access token receive karna.
            Token cookies ya Authorization header se mil sakta hai.
            replace() se "Bearer " remove karke actual token lete hain.
        */
        const token = req.cookies?.accessToken || 
            req.header("Authorization")?.replace("Bearer ", "")

        // Step 2: Token nahi mila toh unauthorized error throw karo.
        if(!token){
            throw new ApiError(401, "Unauthorized request")
        }

        // Step 3: Token ki signature aur expiry verify karna.
        const decodedToken = jwt.verify(
            token, process.env.ACCESS_TOKEN_SECRET
        )

        /*
            Step 4: Decoded token ki _id se user ko database mein find karna.
            Password aur refreshToken ko fetched data se exclude karna.
        */
        const user = await User.findById(decodedToken?._id)
            .select("-password -refreshToken")

        // Step 5: Agar user database mein exist nahi karta.
        if(!user){
            throw new ApiError(401, "Invalid Access Token")
        }

        // Step 6: Authenticated user ko request object mein attach karna.
        req.user = user

        // Step 7: Request ko next middleware ya controller par bhejna.
        next()

    } catch (error) {
        // Invalid, expired token ya kisi aur caught error ko handle karna.
        throw new ApiError(401, error?.message || "Invalid access token")
    }
})