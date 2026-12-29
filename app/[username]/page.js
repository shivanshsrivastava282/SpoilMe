import React from 'react'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from 'next/navigation'
import connectDB from '@/db/connectDb'
import User from '@/models/User'
import { Suspense } from 'react'

const Username = async({params}) => {
    const {username}=await params
    //if the username is not present inthe database
    const checkUser=async()=>{

      await connectDB()
      let u=await User.findOne({username:username})
      if(!u){
        return notFound()
      }
    }
    await checkUser()

  return (
    <>
       <Suspense fallback={null}>
        <PaymentPage username={username} />
       </Suspense>
    </>
  )
}

export default Username
