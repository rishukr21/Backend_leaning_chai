/* ================= STANDARD API RESPONSE CLASS =================

// Is class ka purpose backend ke API responses ko
// ek standard aur consistent format mein client ko bhejna hai.

// Isse har controller mein baar-baar response ka structure
// likhne ki zaroorat nahi padegi.

// ApiError errors ke liye use hota hai,
// jabki ApiResponse mainly successful responses ke liye use hota hai. */

class ApiResponse {
    constructor(statusCode, data, message = "Success"){

        this.statusCode = statusCode  // HTTP status code (200, 201, etc.)

        this.data = data              // Actual data jo client ko bhejna hai

        this.message = message        // Response ka message

        // Agar status code 400 se kam hai toh success = true,
        // otherwise success = false (client ya server error).
        this.success = statusCode < 400
    }
}

export { ApiResponse }