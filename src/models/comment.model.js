import mongoose, {Schema} from "mongoose";

// Aggregation queries ke results ko pages mein divide karne ke liye
// is package ka use karte hain (pagination).
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const commentSchema = new Schema(
    {
        content: {
            type: String,
            required: true
        },
        video: {
            type: Schema.Types.ObjectId,
            ref: "Video"
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    },
    {
        timestamps: true
    }
)

// Plugin ko schema ke saath attach kar rahe hain,
// taaki aggregation queries par pagination apply kar sakein.

// Example: Agar kisi video par 1000 comments hain,
// toh saare comments ek saath fetch karne ke bajaye
// ek page par sirf 10 ya 20 comments fetch kar sakte hain.

// Isse unnecessary data fetching kam hoti hai
// aur application ki performance improve ho sakti hai.

commentSchema.plugin(mongooseAggregatePaginate)

export const Comment = mongoose.model("Comment", commentSchema)