import Link from 'next/link'
import React from 'react'

const navbar = () => {
  return (
    <div className='flex text-black z-10 justify-between w-[62vw] p-3 pl-28'>
        
        <div><img src="hello.jpg" alt="LOGO" /></div>
        
        <ul className='gap-1 flex'>
            <Link href="/loginteachers">
            <li><button type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login as Teacher</button></li></Link>
            <Link href="/loginstudents"> <li><button type="button" className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">Login as Student</button></li></Link>
            
        </ul>
       
    </div>
  )
}

export default navbar
