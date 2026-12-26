import mongoose from "mongoose";
import "mongoose-type-email"

const userSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
    },
    email: {
      type: mongoose.SchemaTypes.Email,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
},
{timestamps:true}
)

const User = mongoose.model("users",userSchema)
export default User;