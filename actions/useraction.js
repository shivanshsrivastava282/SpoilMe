"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connectDb"
import User from "@/models/User"

export const initiate = async (amount, to_username, paymentform) => {
    await connectDB()
     let user=await User.findOne({username:to_username})
    const secret=user.razorpaysecret
    var instance = new Razorpay({ key_id: user.razorpayid , key_secret:secret })

   

    let options ={
        amount:Number.parseInt(amount),
        currency:"INR"
    }
    let x= await instance.orders.create(options)

    //create a payment obj which shows a pending payment in the db
    await Payment.create({oid:x.id,amount:amount/100,to_user:to_username,name:paymentform.name,message:paymentform.message})
    return x
}

export const fetchuser =async (username)=>{
    await connectDB()
    let u =await User.findOne({username:username})
    if (!u){ return null;}
    let user=u.toObject({flattenObjectIds:true})
    return user
}

// export const fetchpayments =async (username)=>{
//     await connectDB()
//     //find all payments sorted by decreasing order of amount and flatten obj ids
//     let p =await Payment.find({to_user:username}).sort({amount:-1}).lean()
//     return p
// }

export const fetchpayments = async (username) => {
  await connectDB();
  let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).lean();
  return p.map((item) => ({
    ...item,
    _id: item._id.toString(),
  }));
};


export const updateProfile=async(data,oldUsername)=>{
    await connectDB()
    let ndata=Object.fromEntries(data)
    //if the username is being updated check if username is available
    if(oldUsername!== ndata.username){

        let u=await User.findOne({username:ndata.username})
        if(u){
            return {error:"Username already exists"}
        }
        await User.updateOne({email:ndata.email},ndata)
        //now update all the usernames in the payment table
        await Payment.updateMany({to_user:oldUsername},{to_user:ndata.username})
    }else{

        await User.updateOne({email:ndata.email},ndata)
    } 
}
