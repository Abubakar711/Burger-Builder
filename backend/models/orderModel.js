import mongoose, { Mongoose } from "mongoose";
import 'mongoose-type-email';
const orderSchema = mongoose.Schema({
    user:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    ingredients:
    {
        salad: { type: Number, default: 0, max: 5 },
        zinger: { type: Number, default: 0, max: 5 },
        cheese: { type: Number, default: 0, max: 5 },
        meat: { type: Number, default: 0, max: 5 },
    },
    totalPrice:
    {
        type: Number,
        required: true
    },
    customer:
    {
        name: { type: String, required: true },
        address: {
            street: { type: String, required: true },
            zipCode: { type: String, required: true },
            country: { type: String, required: true },
        },
        email: { type: mongoose.SchemaTypes.Email, required: true },
    },
    deliveryMethod:
    {
        type: String, required: true
    },
},
    { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
