import Image from "next/image"


const Banner = () => {
  return (
    <div className="h-[370px] bg-black flex items-center">
        <div className="h-[270px] relative w-full">
            <Image src={"/deneme.jpg"} fill alt="asd" className="object-cover"/>
        </div>

    </div>
  )
}

export default Banner