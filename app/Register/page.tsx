"use client"

import Link from "next/link"
import { useState } from "react"


export default function Register() {
    const [userDetails ,setuserDetails]=useState({username:"",email:"",password:""})
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="bg-blue-400 p-5 rounded w-100">
                <h1 className="text-2xl font-bold text-white">Notes</h1>
                <p className="text-white">Note Taking made easier!</p>
                <form >
                    <div className="mt-5 mb-3 w-full">
                        <input onChange={e=>setuserDetails({...userDetails,username:e.target.value})} type="text" placeholder="Name" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className="mb-3 w-full">
                        <input onChange={e=>setuserDetails({...userDetails,email:e.target.value})} type="email" placeholder="Email" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className=" mb-5 w-full">
                        <input onChange={e=>setuserDetails({...userDetails,password:e.target.value})} type="password" placeholder="Password" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className=" mb-3 flex text-white items-center">
                        <button type="submit" className="bg-blue-700 rounded px-3 py-2 text-white">Register</button>
                        <span className="ms-5 text-sm">Already a User ? Click here to <Link href={'/Login'} className="underline text-blue-800">Login</Link></span>
                    </div>
                </form>
            </div>
        </div>
    )
}