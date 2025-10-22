'use client'
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import React, { useState } from 'react'


const Page = () => {
    const router = useRouter();
    const [User, setUser] = useState("");
    const [password, setPassword] = useState("");


    const handleClick = async () => {
        let a = await fetch("/api/student/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ User, password }),
        
        })
         
         
        let res = await a.json()
        let note = document.getElementById("exist")
        if (res) {
            localStorage.setItem("Username", User);
            
            router.push('/studentdashboard')
        } else {
            
            note.innerHTML = "Password is incorrect. Please Enter correct Password"
            
        }
         
    }
    return (
        <div className='container h-[100vh] w-[100vw] bg-cyan-400 flex justify-center'>
            <div className='bg-white h-[60vh] w-[30vw] self-center rounded-[20px] flex flex-col gap-2 '>
                <div className=' text-center text-3xl mt-1'> <b>Login as Student</b> </div>
                <div className='h-[3px] bg-gray-300'></div>
                <div className='flex flex-col gap-6 content-center h-[100%] '><input className='h-[30px] placeholder-black text-center'
                    type="username"
                    placeholder='Enter Username'
                    value={User}
                    onChange={(e) => setUser(e.target.value)} />

                    <input className='h-[30px] placeholder-black text-center'
                     type="password"
                        placeholder='Enter your Password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                </div>
                    <div id='exist' className='flex justify-center content-center'></div>

                <div className='flex justify-center'>
                    <button
                        className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2  "
                        type="button" onClick={handleClick}
                    >
                        Login
                    </button>
                </div>
                <div className=' text-center text-gray-500 hover:text-gray-900'><Link href="/registerstudents">New User?Register</Link></div>



            </div>

        </div>
    )
}

export default Page
