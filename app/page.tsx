import { Button } from '@/components/ui/button'
import { LaptopMinimal } from 'lucide-react';
import { Shirt } from 'lucide-react';
import { ShelvingUnit } from 'lucide-react';
import { MirrorRound } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import Card from "@/components/ui/card"
import { ShoppingCart } from 'lucide-react';
import Banner from '@/components/banner';


import React from 'react'

export default function Home() {
  return (

    <div className='bg-amber-50 animate-in fade-in duration-2000'>
      <div className='w-full relative '>
        <img className='absolute h-140 w-full object-cover object-center bg-center  ' src="https://plus.unsplash.com/premium_photo-1671469876456-b1bafec2d029?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
        <div className='w-full h-140 absolute bg-gradient-to-l from-white-10 to-white/40 ' >

          <div className='flex flex-col justify-center h-full w-[50%] ml-20'>
            <p className='text-[#554520] text-xl mb-10 font-semibold'>The global marketplace</p>
            <p className='text-4xl text-[#0B513D] mb-6 font-bold '>Everyday Essentials</p>
            <p className='text-4xl text-[#554520] mb-10 font-bold'  >Elevated</p>
            <p className='text-white '>SUNAULO is a curated destination for high-quality electronics, lifestyle products, and heritage fashion. Experience a cleaner way to shop the world.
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

      <div className=' h-[50%] py-10 px-6 bg-white     '>
        <p className='text-[#3D2E0B] text-sm mb-8 font-extrabold '>PREMIUM ENGINEERING</p>
        <div className='flex justify-between'>
          <h2 className=' font-semibold text-2xl text-[#0B513D]'>Precision Electronics</h2>
          <button className=' border-b-2 text-[#3D2E0B]'>All Electronics →</button>
        </div>
        {/* card */}
        <div className='flex justify-between mx-10 mt-10 mb-10 '>
          <Card
            image={"https://images.unsplash.com/photo-1585298723682-7115561c51b7?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            Title="Acustic Pro One"
            desc='Hi-Fidelity Series'
            price='$349.00'
            cart={<ShoppingCart />}
          />
          <Card
            image={"https://images.unsplash.com/photo-1589739900593-8b1b925ee197?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            Title="Tablet Pro One"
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
      <div className='mt-10 py-6 px-10 h-328 bg-white m-10 my-10 '>

        <p className='text-[#3D2E0B] text-sm font-extrabold mb-8 '>HERITAGE CRAFT</p>
        <h2 className=' font-semibold text-2xl text-[#0B513D]'>Fashion & Apparel</h2>
        <div className='flex justify-between'>
          <p >A careful seletion of artisinal pieces that define the art well fashion</p>


          <button className='border-b-2 text-[#3D2E0B] '>All Electronics →</button>
        </div>
        <div className='flex'>
          <div className='bg-white mt-10 flex-1'>
            <Banner
              image={"https://images.unsplash.com/photo-1608841802877-d37c913623e2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D "}
              title='Artisinal Apparal'
              className=' h-228 object-cover object-center rounded-2xl   '
              desc='Hand woven  '
              text='absolute bottom-10 left-10 text-white text-2xl font-bold'
              descStyle='absolute bottom-4 left-16  text-white text-    font-bold'
              divStyle='relative h-226'
              button=''
              buttonStyle=''
            >
            </Banner>
          </div>
          <div className='flex flex-1 flex-col h-236  mt-10 overflow-y-hidden gap-6  '>
            <div className='flex-1 bg-white '>
              <Banner
                image={"https://plus.unsplash.com/premium_photo-1661308219954-a8035fbeb546?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D "}
                title='Outwear '
                className='h-126 w-146 ml-10 rounded-2xl   '
                desc='Seasonal Layering '
                text='absolute bottom-1/6 left-28 text-white text-2xl font-bold'
                descStyle='absolute bottom-1/8 left-26  text-white  font-bold'
                divStyle='relative h-126'
                button=''
                buttonStyle=''
              >
              </Banner>
            </div>
            <div className='flex-1 '>
              <Banner
                image={"https://images.unsplash.com/photo-1614179689702-355944cd0918?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D "}
                title=' Accesories'
                className='h-96 w-146  ml-10 mb-8 rounded-2xl  '
                desc='  '
                text='absolute bottom-1/10 left-20 text-white text-2xl font-bold'
                descStyle='absolute bottom-1/18  left-26  text-white  font-bold'
                divStyle='relative h-96'
                button=''
                buttonStyle=''
              >
              </Banner>
            </div>

          </div>

        </div>
      </div>
      {/*  Fifth sectoion */}
      <div className='h-266 bg-white '>
        <div className='bg-white px-10 py-10 my-10 flex items-center flex-col   '>
          <p className='font-light text-[#3D2E0B] mb-4'>Curated Spaces</p>
          <h1 className='text-[#0B513D] text-3xl font-semibold  '>LifeStyle & Living</h1>
          </div >  
          <div className='flex ml-10  '>
          <div className='flex-1'>
            <Banner 
            image={"https://plus.unsplash.com/premium_photo-1682539426329-6bb15a294366?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            title='The Santuary Collection'
            text='absolute bottom-1/2 left-10  text-white  text-4xl'
            desc='Transform your living environment into a haven of peace with our artisanal home decor.'
            descStyle='absolute bottom-1/3 text-white left-10 right-20  text-xl font-light    '
            className='h-146 w-186 rounded-2xl object-center object-cover transition-transform duration-1200 ease-in-out hover:scale-x-110 hover:scale-y-110 '
            divStyle='relative mr-10 h-146 w-186'
            button='Explore Decor'
            buttonStyle='absolute bottom-1/8 left-40 bg-white/20 px-10 py-4 text-white border border-white   '
          
            
            >
            </Banner>
          </div>
          <div className='flex-1 mr-10 '>
            <Banner 
            image={"https://images.unsplash.com/photo-1526559881144-9df4bf3eb37a?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            title='Mindful Wellness'
            text='absolute bottom-1/2 left-10  text-white  text-4xl '
            desc='Curated scents and wellness rituals designed for the modern discerning individual.'
            descStyle='absolute bottom-1/3 left-10 right-10  text-white font-light   text-xl text-right '
            className='h-146 w-166 rounded-2xl hover:scale-x-110 hover:scale-y-110 trasnsition-transform duration-1200 ease-in-out '
            divStyle='ml-10 relative h-146 w-166'
            button='Shop Welness'
            buttonStyle='absolute bottom-1/8 left-40 bg-white/20 px-10 py-4 text-white border border-white '

            
            >
            </Banner>



          </div>
          


        </div>
        </div>
    </div>
  )
}


