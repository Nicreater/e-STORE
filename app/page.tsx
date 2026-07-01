import { Button } from '@/components/ui/button'
import { LaptopMinimal } from 'lucide-react';
import { Shirt } from 'lucide-react';
import { ShelvingUnit } from 'lucide-react';
import { MirrorRound } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import Card from "@/components/ui/card"
import { ShoppingCart } from 'lucide-react';


import React from 'react'


export default function Home() {
  return (

    <div className='bg-gray-200 font-sans  '>

      <div className='w-full relative'>
        <img className='absolute h-140 w-full object-cover object-center bg-center  ' src="https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
        <div className='w-full h-140 absolute bg-gradient-to-l from-white-20 to-white/80 ' >

          <div className='flex flex-col justify-center h-full w-[50%] ml-20'>
            <p className='text-[#554520] text-xl mb-10 font-semibold'>The global marketplace</p>
            <p className='text-4xl text-[#0B513D] mb-6 font-bold '>Everyday Essentials</p>
            <p className='text-4xl text-[#554520] mb-10 font-bold'  >Elevated</p>
            <p className='text-black '>SUNAULO is a curated destination for high-quality electronics, lifestyle products, and heritage fashion. Experience a cleaner way to shop the world.
            </p>
            <div className='flex mt-10 gap-4 '>
              <button className='px-10 py-3 bg-[#0B513D] w-66 text-white'>Shop Marketplace</button>
              <button className='px-10 py-4 bg-white/30 text-[#0B513D]  hover:bg-[#0B513D] hover:text-white w-66'>Disover Categories</button>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons section */}
      <div className='w-full mt-146 flex justify-around bg-white items-center h-40 mb-10    '>
        <div className='flex flex-col items-center gap-2'>
          <Button className='px-10 py-6 bg-[#91918D] '> <Shirt /></Button>
          <span>Fashion</span>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <Button className='px-10 py-6 bg-[#91918D]'  > <LaptopMinimal /> </Button>
          <span>Electronics</span>
        </div>

        <div className='flex flex-col items-center gap-2'>
          <Button className='px-10 py-6 bg-[#91918D]' > <ShelvingUnit /> </Button>
          <span>Life Style</span>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <Button className='px-10 py-6 bg-[#91918D]' > <MirrorRound /> </Button>
          <span>Beauty</span>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <Button className='px-10 py-6 bg-[#91918D]' ><Sparkles /> </Button>
          <span>Besopke</span>
        </div>
        <Button className='px-10 py-6 bg-[#91918D] ' >View all </Button>
      </div>
      {/* Thrid section */}

      <div className=' h-[50%] py-10 px-6 bg-white mb-10     '>
        <p className='text-[#3D2E0B] text-sm mb-8 font-bold'>PREMIUM ENGINEERING</p>
        <div className='flex justify-between'>
          <h2 className=' font-semibold text-2xl text-[#0B513D]'>Precision Electronics</h2>
          <button className=' border-b-2 hover:border-b-black '>All Electronics →</button>
        </div>
        {/* card */}
        <div className='flex justify-between mx-10 mt-10 mb-10 '>
          <Card
            image={"https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=813&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            Title="Acustic Pro One"
            desc='Hi-Fidelity Series'
            price='$349.00'
            cart={<ShoppingCart />}
          />
          <Card
            image={"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=989&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            Title="Acustic Pro One"
            desc='Hi-Fidelity Series'
            price='$349.00'
            cart={<ShoppingCart />}
          />
          <Card
            image={"https://plus.unsplash.com/premium_photo-1668418188837-d40b734ed6d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZWFyYnVkc3xlbnwwfHwwfHx8MA%3D%3D"}
            Title="Acustic Pro One"
            desc='Hi-Fidelity Series'
            price='$349.00'
            cart={<ShoppingCart />}
          />
        </div>
      </div>
      {/* Fourth section */}
      <div className='bg-white h-168 px-10 py-6 '>

        <p className='text-[#3D2E0B] text-sm font-semibold mb-8'>HERITAGE CRAFT</p>
        <h2 className=' font-semibold text-2xl text-[#0B513D] mb-4'>Fashion & Apparel</h2>
        <div className='flex justify-between '>
          <p className='font-serif  '> A careful selection of artisanal pieces that define the Sunaulo aesthetic
          </p>
          <button className=' border-b-2 hover:border-b-black'>All Electronics →</button>
        </div>
        <div className='bg-black h-full flex'>
          <div className='bg-red-500 flex-1'>ds</div>
          <div className='flex-1 flex flex-col '>
            <div className='bg-pink-300 flex-1  '>d</div>
            <div className='bg-blue-500 flex-1 py-16'>ds

            </div>
          </div>

        </div>








      </div>


    </div>
  )
}


