import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <>
   <div>
  
    <div className="container flex h-[100vh] w-[100vw] bg-black   relative">
      <Navbar/>
      <div className="bg-[#00a2e2] h-[100vh] w-[80vw] skew-x-[-30deg] absolute left-[-450px] top-0 border-r-4 border-r-white "></div>
      {/* <div className="bg-blue-900 h-[60vh] w-[60vw] skew-x-[30deg]  "></div> */}

    </div>
    </div>
    </>
  );
}
