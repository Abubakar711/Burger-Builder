import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    user:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    ingredients:
    {
        salad: { type: Number, default: 0 },
        zinger: { type: Number, default: 0 },
        cheese: { type: Number, default: 0 },
        meat: { type: Number, default: 0 },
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
        email: { type: String, required: true },
    },
    deliveryMethod:
    {
        type: String, required: true
    },
},
    { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
