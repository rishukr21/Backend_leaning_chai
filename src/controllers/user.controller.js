/*
    ================= USER REGISTRATION CONTROLLER =================

    Is controller ka purpose new user ko register karna hai.
    Abhi sirf API endpoint ki working test karne ke liye
    dummy response bhej rahe hain.
*/

import { asyncHandler } from "../utils/asyncHandler.js"

/*
    asyncHandler controller ko wrap karta hai,
    taaki async errors automatically error-handling middleware
    ke paas forward ho jaayein aur baar-baar try-catch na likhna pade.
*/

const registerUser = asyncHandler(async (req, res) => {

    /*
        req -> Client se aane wali request aur uska data.
        res -> Client ko response bhejne ke liye.
    */

    // HTTP status code 200 (OK) ke saath JSON response bhejna.
    res.status(200).json({
        message: "ok"
    })
})

// Controller ko export kar rahe hain taaki routes mein use kar sakein.
export { registerUser }