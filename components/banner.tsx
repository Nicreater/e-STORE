export default function Banner ({image,className,title,desc,text,descStyle,divStyle,button,buttonStyle}:{
    image:string,
    title:string,
    desc:string,
    text:string,
    className:string,
    descStyle:string,
    divStyle:string,
    button:string,
    buttonStyle:string
}){
    return(
        <div className={divStyle}>
                <img className={`${className} absolute `}  src={image} alt=""/>
                {/* <div className=" w-full h-236 absolute bg-linear-to-b from-black/0 to-black/40"></div> */}
            <h2 className={text}>{title}</h2>
            <p className={descStyle}>{desc}</p>
            <button className={buttonStyle}
            >{button}</button>
        </div>
        

    

    )
}