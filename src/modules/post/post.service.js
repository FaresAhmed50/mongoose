import postModel from "../../models/post.model.js";
import {userModel} from "../../models/user.model.js";


export const postService = {
    addPost : async (req, res) => {

        const {userId} = req.body;

        const post = await postModel.create(req.body);

        await userModel.findByIdAndUpdate(userId , { $push: { posts : post._id } });

        return res.status(201).json(post);
    }
}