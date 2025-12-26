import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// Place an Order from fontend
const placeOrder = async (req, res) => {
    
    const frontend_url="http://localhost:5173";

    try {
        const newOrder = new orderModel({
            userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
        })

        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}});

        res.json({ success: true, message: "Order Placed Successfully", order: newOrder });

    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Error placing order" });
    }
};

//user order for frontend
const userOrders=async(req,res)=>{
    try{
        const orders=await orderModel.find({userId:req.body.userId});
        res.json({success:true,data:orders})
    }catch(error){
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

// Fetch all orders (Admin View)
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error fetching orders" });
    }
};

// Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        const updatedOrder = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });

        res.json({ success: true, message: "Order Status Updated", order: updatedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error updating order status" });
    }
};

export { placeOrder, listOrders, updateOrderStatus,userOrders };
