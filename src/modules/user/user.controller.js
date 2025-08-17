import {Router} from "express";
import userService from "./user.service.js";

const userRouter = Router();



userRouter.route("/addUser").post(userService.addUser);
userRouter.route("/updateUser").post(userService.updateUser);
userRouter.route("/getUser").get(userService.findUser);

















export default userRouter;