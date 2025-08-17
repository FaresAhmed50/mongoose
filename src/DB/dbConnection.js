import mongoose from "mongoose";


const checkConnection = async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/SarahApp")
        .then(() => {
            console.log("Connected to MongoDB");
        }).catch((err) => {
            console.log(err);
        })
}




export default checkConnection;









