import mongoose, {Schema} from 'mongoose';




const postSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content : {
        type : String,
        trim: true
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
});



const postModel = mongoose.models.post || mongoose.model("post", postSchema);
export default postModel;