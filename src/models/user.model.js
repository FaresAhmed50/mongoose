import mongoose from "mongoose";



const userSchema =  new mongoose.Schema({
    name: {
        type: String,

        validate : {
            validator :  (val) =>   {
                console.log(val);
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    email: {
        type: String,
        unique: [true , "email must be a unique"],
    },
    password: {
        type: String,
    },
    age : {
        type: Number,
    },
    conformed : {
        type: Boolean,
    },
    posts : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
    }
});


export const userModel = mongoose.models.usser ||  mongoose.model("user" , userSchema);

userModel.syncIndexes();