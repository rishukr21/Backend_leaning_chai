// ================= ASYNC HANDLER =================

// Is utility function ka purpose asynchronous controllers
// mein errors ko automatically handle karna hai.

// Isse har controller mein baar-baar try-catch block
// likhne ki zaroorat nahi padti.

// Agar async operation (database query, API call, etc.) mein
// koi error aata hai, toh use Express ke error-handling
// middleware ke paas forward kar diya jata hai.

const asyncHandler = (requestHandler) => {

    // requestHandler -> actual controller function
    // asyncHandler ek Higher Order Function hai,
    // kyunki ye function accept karta hai aur function return karta hai.

    return (req, res, next) => {

        // requestHandler ko execute karke uske result ko
        // Promise.resolve() ki help se Promise mein wrap karte hain.

        // Agar Promise reject hota hai, toh catch() error ko catch karega.

        // next(err) error ko Express ke error-handling
        // middleware ke paas forward karega.

        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err))
    }
}

export { asyncHandler }



// const asyncHandler = () => {}
// const asyncHandler = (func) => () => {}
// const asyncHandler = (func) => async () => {}


// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next)
//     } catch (error) {
//         res.status(err.code || 500).json({
//             success: false,
//             message: err.message
//         })
//     }
// }