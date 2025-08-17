import {userModel} from "../../models/user.model.js";
import mongoose from "mongoose";


const userService = {

    addUser : async (req , res , next) => {

        try {
            const user = await userModel.create(req.body);

            return res.status(201).json({massage: " user created sussefully" ,  user});

        }catch(err){
            return res.status(500).json({error:err , err : err.message});
        }
    },

    findUser : async (req , res , next) => {
        try {
            const users = await userModel.find().populate([
                {
                    path: "posts",
                    model: "post",
                }
            ]);

            console.log(JSON.stringify(users, null, 2));


            return res.status(201).json({massage: " user created sussefully" ,  users});

        }catch(err){
            return res.status(500).json({error:err});
        }
    },



    updateUser : async (req , res , next) => {

        const {email, age} = req.body;

        const user = await userModel.updateOne({email} , { age } , {runValidators: true} );

    }
}



export default userService;