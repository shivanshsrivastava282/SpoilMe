"use client"

import React from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useraction'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { fetchuser, fetchpayments } from '@/actions/useraction'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast,Bounce } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';

const PaymentPage = ({username}) => {
    // const { data: session } = useSession()
    const [paymentform, setPaymentform] = useState({name:"",message:"",amount:""})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const searchParams=useSearchParams()
    const router=useRouter()


    useEffect(() => {
      getData()
    
    }, [])

    useEffect(() => {
      if(searchParams.get("paymentdone")=="true"){
            toast('Thanks for your donation!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
            });
            router.replace(`/${username}`)
        }
          
        
    
    }, [searchParams, router, username])
    
    

    const handleChange=(e) => {
        setPaymentform({...paymentform,[e.target.name]:e.target.value})
      
    }

    const getData= async () => {
        let u=await fetchuser(username)
        setcurrentUser(u)
        let dbpayments=await fetchpayments(username)
        setPayments(dbpayments)
      
    }
    
    
    const pay= async (amount) => {
        //get the order id
        let a =await initiate(amount,username,paymentform)
        let orderId=a.id
      var options = {
            "key":currentUser.razorpayid, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "SpoilMe", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, // This is a sample Order ID. Pass the id obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "<name>", //your customer's name
                "email": "<email>",
                "contact": "<phone>" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        };
        var rzp1 = new window.Razorpay(options);
            rzp1.open();
        
    }

    
    
  return (
    <>
         <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark" />
       <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

    <div className="cover relative w-full h-44 sm:h-60 md:h-72 lg:h-80 bg-slate-950">
        <div className="absolute inset-0 overflow-hidden">
            <img className='w-full h-full object-cover blur-xl opacity-40 scale-110' src={currentUser.coverpic} alt="" />
        </div>
        <img className='relative z-10 w-full h-full object-contain' src={currentUser.coverpic} alt="" />
        <div className='absolute z-20 -bottom-12 sm:-bottom-14 flex items-center w-full justify-center'>
            <img className='w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-full border-2 border-gray-700 bg-slate-900' src={currentUser.profilepic} alt="" />
        </div>
    </div>
    <div className="info flex gap-2 flex-col justify-center items-center mt-14 sm:mt-16 px-4 text-center">
        <div className='font-bold text-lg sm:text-xl break-all'>@{username}</div>
        <div className='text-slate-400 text-sm sm:text-base'>Creating Animated Art for VTT'S</div>
        <div className='text-slate-400 text-sm sm:text-base'> {payments.length} Payments .   ₹{payments.reduce((a, b) => a + b.amount, 0)} raised</div>

        <div className="payment mt-8 md:mt-10 mb-8 flex flex-col-reverse lg:flex-row gap-5 w-full max-w-6xl text-left">
            <div className="supporters w-full lg:w-1/2 bg-slate-950 rounded-lg p-4 sm:p-6">
                <h2 className='text-xl sm:text-2xl font-bold my-1'>Supporters</h2>
                <ul className='text-sm sm:text-base'>
                    {payments.length==0 && <div className='text-slate-400 py-3'>No payments yet</div>}
                    {payments.map((p,i)=>{
                    return <li key={i} className='my-3 sm:mx-2'><div className='flex gap-2.5 items-start sm:items-center'>
                        <img className='shrink-0' src="/worker-ezgif.com-effects.gif" width={33} height={33} alt="" /><span className='wrap-break-word min-w-0'>{p.name} donated <span className='font-bold'>₹{p.amount}</span> with a message "{p.message}"</span></div>
                    </li>
                    })}
                    
                    
                </ul>
            </div>
            <div className="makepayment w-full lg:w-1/2 bg-slate-950 rounded-lg p-4 sm:p-6">
                <h2 className='font-bold my-1 text-xl sm:text-2xl'>Make a Payment</h2>
                <div className='flex flex-col gap-3 sm:mx-2 my-3'>
                    <input onChange={handleChange} value={paymentform.name} placeholder='Enter a Name' className='w-full border-2 border-slate-700 bg-transparent px-3 py-2.5 rounded-lg text-sm sm:text-base' type="text" name="name" id="" required/>
                    <input onChange={handleChange} value={paymentform.message} placeholder='Enter a Message' className='w-full border-2 border-slate-700 bg-transparent px-3 py-2.5 rounded-lg text-sm sm:text-base' type="text" name="message" id="" required/>
                    <input onChange={handleChange} value={paymentform.amount} placeholder='Enter a Amount' className='w-full border-2 border-slate-700 bg-transparent px-3 py-2.5 rounded-lg text-sm sm:text-base' type="text" name="amount" id="" required/>
                    <button onClick={()=>{pay(paymentform.amount*100)}} className='w-full rounded-xl relative py-3 px-5 inline-flex items-center justify-center overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800 disabled:bg-slate-600 disabled:from-purple-100' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length<1}>Pay</button>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 sm:mx-2 my-4'>
                     <button className='w-full bg-slate-700 py-3 px-4 rounded-lg text-sm sm:text-base disabled:bg-gray-600' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4}  onClick={()=>{pay(10000)}}>Pay ₹100</button>
                     <button className='w-full bg-slate-700 py-3 px-4 rounded-lg text-sm sm:text-base disabled:bg-gray-600' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4}  onClick={()=>{pay(25000)}}>Pay ₹250</button>
                     <button className='w-full bg-slate-700 py-3 px-4 rounded-lg text-sm sm:text-base disabled:bg-gray-600' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4}  onClick={()=>{pay(50000)}}>Pay ₹500</button>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default PaymentPage
