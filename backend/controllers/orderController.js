import Order from "../models/orderModel.js"

export const createOrder = async (req, res) => {
    try {
        const { ingredients, totalPrice, customer, deliveryMethod } = req.body;
        if (!ingredients || !totalPrice || !customer || !deliveryMethod) {
            res.status(400).json({
                status: false,
                message: "compulsory fields are missing"
            })
        }

        const order = new Order({
            user: req.user._id,
            ingredients,
            totalPrice,
            customer,
            deliveryMethod
        })

        await order.save();
        res.status(200).json({
            status: true,
            message: "order placed successfully"
        })
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message || "something went wrong"
        })
    }
}

export const getOrders = async (req, res) => {
    try {
        const order = await Order.find({ user: req.user._id })
        res.status(200).json(order)
    } catch (error) {
        res.status(400).json({
            status: true,
            message: error.message || "something went wrong"
        })
    }
}