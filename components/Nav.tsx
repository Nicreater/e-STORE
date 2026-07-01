import Link from "next/link"

export default function Nav(){

    return(
        <div >
        <ol className="flex justify-between pl-10 pr-10 py-4 font-semibold  text-[#474744] font-luma bg-white">

        <li className="text-[#064E3B]  text-2xl">
            <Link href="/">
            Dokan
            </Link>
        </li>

        <li className="hover:text-[#064E3B] hover:underline">
            <Link href="/">
            Home
            </Link>
        </li>
        <li className="hover:text-[#064E3B] hover:underline">
            <Link href="/products">
            products
            </Link>
        </li>

        <li className="hover:text-[#064E3B] hover:underline">
        
            <Link href="/profile">
            profile
            </Link>
        </li>

        <li className="hover:text-[#064E3B] hover:underline">
            <Link href="/aboutus">
            about us
            </Link>
        </li>

        <li>
        <Link href="/cart">
            🛒
            </Link>
        
        </li>


        </ol>
        </div>
    )
}