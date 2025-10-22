'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Dashboardnav from '@/components/dashboardnav';

const Page = () => {
  const router = useRouter();
  const [User, setUsername] = useState('');
  const [teachers, setTeachers] = useState('')
  const [query, setquery] = useState('')
  const [value, setValue] = useState('')

  const fetchdata = useCallback(async () => {
    const a = await fetch("/api/studentdash", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    })
    let res = await a.json()
    // console.log(res)

    res.forEach((item, index) => {
      // console.log(item.Username)
      let list = document.createElement("button")
      list.innerText = item.Username
      let lst = document.getElementById("lst")
      lst.appendChild(list)
      list.onclick = () => {
        list.className = "border-2"
        // console.log(list.innerText)
        setTeachers(list.innerText)
        
        // console.log(teachers)
      }
      list.classList.add("cursor-pointer", "type-radio")
    });
  }, [value])
 


  useEffect(() => {
    const isLoggedIn = document.cookie.includes('sloggedIn=true');
    if (!isLoggedIn) {
      router.push('/loginstudents');
    }
    const storedUser = localStorage.getItem('Username');

    setUsername(storedUser);
    // console.log('Username:', storedUser);
    fetchdata()
  }, [fetchdata , router]);


  const handleClick = async () => {
    
   let text = document.getElementById("text")
   const k = await fetch("/api/teachers/Quaries",{
    method: "POSt",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({query , teachers})
   })
   window.location.reload()
  //  console.log(query)
  //  console.log(teachers)

  }



  return (
    <>
      <Dashboardnav />
      <div className='flex flex-col m-7 items-start' id='lst'>
        {/* <button onClick={change} className='cursor-pointer flex ' value="Dev" ><div>hi</div></button> */}
      </div>
      <div className='flex justify-center'>
        <div className="w-[50vw]">
          <div className=" relative w-full min-w-[200px]">
            <textarea id="text" value={query}
              className="peer h-full min-h-[140px] w-full resize-none rounded-[7px] border border-blue-gray-200 border-t-transparent bg-transparent px-3 py-2.5 font-sans text-sm font-normal text-blue-gray-700 outline transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 focus:border-2 focus:border-gray-900 focus:border-t-transparent focus:outline-0 disabled:resize-none disabled:border-0 disabled:bg-blue-gray-50"
              placeholder=" " onChange={(e) => setquery(e.target.value)}></textarea>
            <label
              className="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none text-[11px] font-normal leading-tight text-blue-gray-400 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-md before:border-t before:border-l before:border-blue-gray-200 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-md after:border-t after:border-r after:border-blue-gray-200 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-blue-gray-500 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:border-gray-900 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:border-gray-900 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500">
              Message
            </label>
          </div>
        </div>
      </div>
      <div className='flex justify-end w-[50vw] justify-self-center mt-4'>
        <button type="button" 
          className=" py-2.5 px-6 text-sm rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 shadow-lg shadow-blue-500/50 text-white cursor-pointer font-semibold text-center transition-all duration-500 hover:bg-gradient-to-l"onClick={handleClick}>Submit</button>

      </div>

    </>
  );
};

export default Page;
