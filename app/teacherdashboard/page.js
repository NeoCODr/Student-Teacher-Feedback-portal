'use client'

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Dashboardnav from '@/components/dashboardnav';

const Page = () => {
  const router = useRouter();
  const [User, setUsername] = useState('');
  const [chats, setchats] = useState([])

  useEffect(() => {
    const isLoggedIn = document.cookie.includes('loggedIn=true');
    if (!isLoggedIn) {
      router.push('/loginteachers');
    }


    const storedUser = localStorage.getItem('Username');

    setUsername(storedUser);

    const fetchandcheck = async (username) => {

      const res = await fetch("/api/teachersdash", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username }),
      })
      const data = await res.json()
      // console.log(data)

      setchats(data)
    }
    fetchandcheck(storedUser)

  }, [router])




  return (
    <>
      <Dashboardnav />
      <div className="py-10 h-screen bg-gray-300 px-2">
        <div className="max-w-md mx-auto bg-gray-100 shadow-lg rounded-lg overflow-hidden md:max-w-lg">
          <div className="md:flex">
            <div className="w-full p-4">

              <div className="relative">
                <input
                  type="text"
                  className="w-full h-12 rounded focus:outline-none px-3 focus:shadow-md"
                  placeholder="Search..."
                />
                <i className="fa fa-search absolute right-3 top-4 text-gray-300"></i>

                </div>

              <ul>
                {chats.map((chat, idx) =>
                  chat.quaries.map((q, i) => (
                    <li
                    key={(idx,i)}
                      className="flex justify-between items-center bg-white mt-2 p-2 hover:shadow-lg rounded cursor-pointer transition"
                    >
                      <div className="flex ml-2 gap-1">
                        <img
                          src={chat.img}
                          alt="pfp"
                          width="40"
                          height="40"
                          className="rounded-full border-1 " 
                          />
                        <div className="flex flex-col w-[409px]">
                          <p className="break-words">{q}</p>
                        </div>
                      </div>
                    </li>
                  ))
                )}


              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Page
