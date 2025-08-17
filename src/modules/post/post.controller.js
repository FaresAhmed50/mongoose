import {Router} from "express";
import {postService} from "./post.service.js";


const postRouter = Router();


postRouter.route("/addPost").post(postService.addPost)








export default postRouter;