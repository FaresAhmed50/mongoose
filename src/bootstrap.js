import checkConnection from "./DB/dbConnection.js";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/post/post.controller.js";


const bootstrap = ({app , express}) => {


    app.use(express.json());


    checkConnection();



    app.use("/user" , userRouter);

    app.use("/post" , postRouter);


    app.use("{/*demo}" , (req, res) => {
        return res.status(404).send(`url Not Found ${req.originalUrl}`);
    })





}



export default bootstrap;