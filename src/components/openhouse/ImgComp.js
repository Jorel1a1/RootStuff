import React from "react"
import Image from "next/image"

function ImgComp({ image }) {
  return <Image src={image} alt="image" className={"w-full h-full object-cover"} />
}

export default ImgComp
