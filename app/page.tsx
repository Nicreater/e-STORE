import React from 'react'


export default function Home(){
  return (
    <div className='relative w-screen h-screen'>
    <img className='absolute h-140 w-full object-cover object-center bg-center  ' src="https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
    <div className='w-full h-140 absolute bg-gradient-to-l from-white-20 to-white/80 ' >
    
    <div className='flex flex-col justify-center h-full w-[50%] ml-20'>
    <p className='text-[#554520] text-xl mb-10 font-semibold'>The global marketplace</p>
    <p className='text-4xl text-[#0B513D] mb-6 font-bold '>Everyday Essentials</p>
    <p className='text-4xl text-[#554520] mb-10 font-bold'  >Elevated</p>   
    <p className='text-black '>SUNAULO is a curated destination for high-quality electronics, lifestyle products, and heritage fashion. Experience a cleaner way to shop the world.
      </p> 
      <div className='flex mt-10 gap-4 '>
    <button className='px-10 py-3 bg-[#0B513D] w-66'>Shop Marketplace</button>
    <button className='px-10 py-4 bg-white/30 text-[#0B513D]  hover:bg-[#0B513D] hover:text-white w-66'>Disover Categories</button>
     </div>

    </div>
    
    </div>



    </div>
  )
}


