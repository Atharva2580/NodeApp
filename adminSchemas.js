import mongoose from "mongoose";
import { Schema } from "mongoose";

const adminSchema = new Schema({
    name : String,
    pass : String,
    email : String,
    age : Number,
    address : String,
    role : String,
})

const AdminModel = mongoose.model("Admin", adminSchema);
export default AdminModel;