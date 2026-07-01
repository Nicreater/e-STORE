import Link from "next/link"

export default function Footer(){
    return(
        <div className="p-10 bg-white text-black flex items-center gap-10 font-light ">
        
        <div className=" flex-2 flex flex-col gap-10">
            <h1 className="text-[#0B513D] text-2xl font-bold ml-20 ">SUNAULO</h1>
            <p className="w-86 ml-20 "> Redefining luxury through the lens of Himalayan heritage and conscious curation. Crafted for 
                enduring value, our collection bridges ancient wisdom with contemporary aesthetic living, 
                ensuring every piece carries the soul of its origin.
                </p>
        </div>
        <div className="flex flex-col flex-1 gap-8"> 
        <h2 className="text-[#0B513D] text-xl font-bold" >MARKETPLACE</h2>
        <ol className="flex flex-col gap-4 ">
        <li className="hover:text-[#0B513D] hover:underline">New Arrivals</li>
        <li className="hover:text-[#0B513D] hover:underline">Fashions</li>
        <li className="hover:text-[#0B513D] hover:underline">Electronics</li>
        <li className="hover:text-[#0B513D] hover:underline">Lifestyle</li>
        </ol>
        </div>

        <div className="flex-1 flex flex-col gap-8 ">
            <h2 className="text-[#0B513D] text-xl font-bold">COMPANY</h2>
            <ol className="flex flex-col gap-4">
            <li className="hover:text-[#0B513D] hover:underline">
                <Link href="/">Home</Link>
            </li>
            <li className="hover:text-[#0B513D] hover:underline">
                <Link href="/products">
                Products
                </Link>
            </li>
            <li className="hover:text-[#0B513D] hover:underline">
                <Link href="/aboutus">About us </Link>
            </li>
            <li className="hover:text-[#0B513D] hover:underline">
                <Link href="/profile">Profile</Link>
            </li>
            </ol>
        </div>

        <div className="flex flex-2 flex-col gap-8">
        <h2 className=" text-[#0B513D] text-2xl font-bold ">THE NEWSLETTER</h2>
        <p>Recieve stories from the Himalayas </p>
        <div className="flex w-86  border-b-1 gap-30 ">
        <input className=" outline-none"  type="text" placeholder="Your email address" />
        <button
        className="bg-white/30 text-[#0B513D]   "
        >JOIN</button>
        </div>
        </div>



        </div>

    )
}