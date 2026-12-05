// Mongoose ka use Node.js application ko MongoDB ke saath
// connect karne aur database models banane ke liye hota hai.
import mongoose, { Schema } from "mongoose";

// JWT ka use access token aur refresh token generate karne ke liye hota hai.
import jwt from "jsonwebtoken";

// Bcrypt ka use password ko securely hash aur verify karne ke liye hota hai.
import bcrypt from "bcrypt";


// ================= USER SCHEMA =================

// Schema define karta hai ki MongoDB mein user ka data
// kis structure aur format mein store hoga.

const userSchema = new Schema(
    {
        username: {
            type: String,       // Username string hona chahiye
            required: true,     // Username dena compulsory hai
            unique: true,       // Do users ka same username nahi ho sakta
            lowercase: true,    // Username lowercase mein convert ho jayega
            trim: true,         // Starting aur ending ki extra spaces remove hongi
            index: true         // Username se searching fast hogi
        },

        email: {
            type: String,
            required: true,
            unique: true,       // Har user ka email unique hona chahiye
            lowercase: true,    // Email lowercase mein store hoga
            trim: true
        },

        fullName: {
            type: String,
            required: true,
            trim: true,
            index: true         // Full name se searching fast karne ke liye
        },

        avatar: {
            type: String,
            // Profile photo ka Cloudinary URL store hoga,
            // actual image database mein store nahi hogi.
            required: true
        },

        coverImage: {
            type: String
            // Cover image ka Cloudinary URL store hoga.
            // Required nahi hai, isliye optional field hai.
        },

        watchHistory: [
            {
                // User ne jo videos dekhi hain,
                // un videos ki MongoDB ObjectIds store hongi.
                type: Schema.Types.ObjectId,

                // Video model ke saath relationship establish karta hai.
                // populate() ki help se video ki details fetch kar sakte hain.
                ref: "Video"
            }
        ],

        password: {
            type: String,

            // Agar password nahi diya toh custom error message milega.
            required: [true, "Password is required"]
        },

        refreshToken: {
            type: String

            // User ka refresh token database mein store karenge.
            // Isse naya access token generate karne mein help milegi.
        }
    },

    {
        // Mongoose automatically do fields create karega:
        // createdAt -> user kab create hua
        // updatedAt -> user last time kab update hua
        timestamps: true
    }
);


// ================= PASSWORD HASHING =================

/* pre("save") ek Mongoose middleware/hook hai.
    Jab bhi document save hoga, usse pehle ye function chalega.

Iska purpose password ko database mein save hone se pehle
hash karna hai, taaki plain text password store na ho. */

userSchema.pre("save", async function () {

    // "this" currently save ho rahe user document ko represent karta hai.

    // Agar password modify nahi hua hai toh function se return kar jao.
    // Isse already hashed password dobara hash nahi hoga.

    if (!this.isModified("password")) return;

    // Agar user naya hai ya password change hua hai,
    // toh bcrypt ki help se password hash kar do.

    // 10 bcrypt ka salt rounds/cost factor hai.
    // Higher value se hashing computationally expensive hoti hai.

    this.password = await bcrypt.hash(this.password, 10);

    // Async hook complete hone ke baad save operation continue hoga.
});


// ================= PASSWORD VERIFICATION =================

/* userSchema.methods ki help se hum custom instance methods
   bana sakte hain, jinhe kisi user document par call kar sakte hain.

   Ye function login ke time check karega ki user ne
   correct password enter kiya hai ya nahi. */

userSchema.methods.isPasswordCorrect = async function (password) {

    // password -> user ne login ke time jo password enter kiya hai.
    // this.password -> database mein stored hashed password.

    // bcrypt.compare() entered password ko stored hash se verify karta hai.

    // Password correct hai -> true
    // Password incorrect hai -> false

    return await bcrypt.compare(password, this.password);
};


// ================= ACCESS TOKEN =================

// Access token ka use protected routes ko access karne ke liye hota hai.

// Example: Like video, upload video, update profile, etc.

// Access token generally short-lived hota hai.

userSchema.methods.generateAccessToken = function () {

    // jwt.sign() ek signed JWT generate karta hai.

    return jwt.sign(
        {
            // PAYLOAD:
            // Token ke andar user ki kaunsi information rakhni hai.

            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName

            // Password ko JWT payload mein kabhi store nahi karna,
            // kyunki JWT payload ko decode karke padha ja sakta hai.
        },

        // Secret key jo token ko sign aur verify karne ke kaam aati hai.
        // Isko .env file mein securely store karte hain.

        process.env.ACCESS_TOKEN_SECRET,

        {
            // Access token kitne time baad expire hoga.
            // Example: "15m", "1h", "1d"

            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};


// ================= REFRESH TOKEN =================

// Refresh token ka use access token expire hone ke baad
// naya access token generate karne ke liye hota hai.

// Isse user ko baar-baar login nahi karna padta.

// Refresh token generally access token se zyada time valid hota hai.

userSchema.methods.generateRefreshToken = function () {

    return jwt.sign(
        {
            // Refresh token mein sirf user ki ID rakh rahe hain,
            // kyunki user ko identify karne ke liye itna sufficient hai.

            _id: this._id
        },

        // Refresh token ki secret key access token se alag rakhenge.

        process.env.REFRESH_TOKEN_SECRET,

        {
            // Refresh token ki expiry duration.
            // Example: "7d", "10d", "30d"

            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};


// ================= MODEL CREATION =================

// Schema sirf database document ka structure define karta hai.

// Model ki help se hum actual database operations perform karte hain.
// Example: User.create(), User.findOne(), User.findById(), etc.

// Mongoose generally "User" model ke liye "users" collection use karega.

export const User = mongoose.model("User", userSchema);