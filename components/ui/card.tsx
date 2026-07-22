export default function Card({image, Title,cart,desc,price}:{
  image:string,
  Title:string,
  cart: React.ReactNode,
  desc:string,
  price:string
}){
return(
  <div className="flex flex-col items-center gap-6 bg-black/10 backdrop-blur  rounded-2xl ">
    <div>
      <img className={`w-96 h-86 rounded-t-2xl`}
       src={image} />
    </div>
    <div>
      <h2 className="text-[#064E3B] font-semibold">{Title}</h2>
    <p>{desc}</p>
    </div>
    <div className="flex justify-around w-full  ">
        <p className="text-[#064E3B] font-bold">{price}</p>
        <button className="pb-6 ">{cart}</button>
    </div>
  </div>
)
}
