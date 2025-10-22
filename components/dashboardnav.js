'use client'

import Link from 'next/link'
import React, { useEffect , useState } from 'react'


const Dashboardnav = () => {
  const [User, setUsername] = useState("")
  
  useEffect(() => {
    const storedUser = localStorage.getItem('Username');
    setUsername(storedUser)
    
 
    
  }, [])
  const handleclick = () => {
    document.cookie = "sloggedIn = false"
    document.cookie = "loggedIn = false"
    window.location.href = "/"

  }
  
 
        

  return (
    <div className='flex bg-cyan-500 h-auto p-4.5 justify-between '>
      <ul className='flex gap-3'>
        <li>DashBoard</li>
       <Link href= "/Quaries"> <li>Queries</li></Link>
        <li>Hello {User}</li>

      </ul>
      <ul>
        <li onClick={handleclick} className=' cursor-pointer'>Logout</li>
      </ul>
    </div>
  )
}

export default Dashboardnav
