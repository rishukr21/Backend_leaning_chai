// ================= CUSTOM API ERROR CLASS =================

// Is class ka purpose backend mein errors ko handle karna
// aur sabhi API errors ka ek standard format maintain karna hai.

// JavaScript ki built-in Error class ko extend karke hum
// apni custom ApiError class bana rahe hain, jisme statusCode,
// message, errors aur stack trace jaisi information store kar sakte hain.

// Isse baar-baar error response ka structure likhna nahi padega
// aur centralized error handling karna easy ho jayega.

class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        errors = [],
        stack = ""
    ){
        // Parent class (Error) ke constructor ko call kar rahe hain.
        // Derived class mein 'this' use karne se pehle super() zaroori hai.
        super(message)

        this.statusCode = statusCode  // HTTP status code (400, 404, 500, etc.)
        this.data = null              // Error response mein successful data nahi hai
        this.message = message        // Error ka description
        this.success = false          // Batata hai ki request successful nahi hui
        this.errors = errors          // Multiple errors ki details store karne ke liye

        // Stack trace batata hai ki error code mein kahan
        // aur kis function call ke through generate hua hai.
        // Ye debugging mein help karta hai.

        if (stack) {
            // Agar stack trace already provide kiya gaya hai,
            // toh usi ko use karo.
            this.stack = stack
        } else {
            // Agar stack trace provide nahi kiya gaya hai,
            // toh automatically generate karo.

            // this.constructor pass karne se ApiError constructor
            // stack trace se exclude ho jata hai.
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export {ApiError}