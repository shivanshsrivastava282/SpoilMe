"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import { useState } from 'react'

const Navbar = () => {
  const [showdropdown, setShowdropdown] = useState(false)
  const { data: session } = useSession()
  // if(session) {
  //   return <>
  //     Signed in as {session.user.email} <br/>
  //     <button onClick={() => signOut()}>Sign out</button>
  //   </>
  // }
  return (
    <nav className='bg-slate-950 text-white flex flex-col md:flex-row justify-between px-4 sm:px-6 py-3 md:py-0 gap-3 md:gap-4 md:h-16 items-center relative z-20'>
      <div className="logo font-bold text-lg sm:text-xl shrink-0"><Link href={"/"}>SpoilMe</Link></div>
      {/* <ul className='flex justify-between gap-8'>
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Sign up</li>
            <li>Login</li>
        </ul> */}

      <div className='flex flex-wrap gap-3 sm:gap-6 justify-center items-center relative max-w-full'>
        {session && <div className='relative max-w-full'>
          <button id="dropdownHoverButton" onClick={() => { setShowdropdown(!showdropdown) }} data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" className="rounded-xl relative py-2 px-4 sm:px-5 max-w-[calc(100vw-2rem)] inline-flex items-center justify-center overflow-hidden text-xs sm:text-sm font-medium text-heading rounded-base group bg-linear-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800" type="button">
            <span className="truncate">Welcome {session.user.email}</span>
            <svg className="w-4 h-4 ms-1.5 -me-0.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
          </button>

          <div id="dropdownHover" className={`z-50 ${showdropdown ? "" : "hidden"} rounded-xl mt-2 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-0 bg-slate-950 absolute border border-slate-800 shadow-lg w-44`}>
            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownHoverButton">
              <li>
                <Link href={"/profile"} onClick={() => setShowdropdown(false)} className='inline-flex items-center w-full p-2 hover:bg-slate-800 hover:text-white rounded'>
                   Profile
                </Link>
              </li>
              <li>
                <Link href="/" onClick={() => setShowdropdown(false)} className="inline-flex items-center w-full p-2 hover:bg-slate-800 hover:text-white rounded">Home</Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} onClick={() => setShowdropdown(false)} className="inline-flex items-center w-full p-2 hover:bg-slate-800 hover:text-white rounded">Your Page</Link>
              </li>
              <li>
                <Link href="#" onClick={() => { setShowdropdown(false); signOut(); }} className="inline-flex items-center w-full p-2 hover:bg-slate-800 hover:text-white rounded">Sign out</Link>
              </li>
            </ul>
          </div>
        </div>}

        {!session && <div>
          <Link href={"/login"}>
            <button className='rounded-xl px-5 py-2 text-sm font-medium bg-linear-to-br from-cyan-500 to-blue-500 hover:opacity-90 transition'>Login</button>
          </Link>
        </div>}
      </div>
    </nav>
  )
}

export default Navbar
