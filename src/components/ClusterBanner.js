import React from "react"
import Image from "next/image";
import arts from "../../public/images/banner/arts.png"
import community from "../../public/images/banner/community.png"
import culture from "../../public/images/banner/culture.png"
import makers from "../../public/images/banner/makers.png"
import sports from "../../public/images/banner/sports.png"
import govt from "../../public/images/banner/govt.png"

// for landing page quick access resource cards
export default function ClusterBanner({ category }) {
    let banner = arts
    let bannertext = "Arts"
    switch (category){
        case "arts":
            banner = arts
            bannertext = "Arts"
            break;
        case "community":
            banner = community 
            bannertext = "Community"
            break;
        case "culture":
            banner = culture
            bannertext = "Culture"
            break;
        case "makers":
            banner = makers 
            bannertext = "Makers"
            break;
        case "sports":
            banner = sports
            bannertext = "Sports"
            break;
        case "student-groups":
            banner = govt
            bannertext = "Student Government"
            break;
    }
  return (
    <>
            <div className="absolute top-56 text-white header lg:left-20 xl:left-44 px-6 z-[50] font-bold shadow-black"> {bannertext} </div>
            <div id="stuorgbanner" className="h-96 relative w-full mt-20 ">
                <div id="stuorgbanneroverlay" className="z-[49] absolute w-full h-full"> </div>
                <Image src={banner} layout="fill" objectFit="cover"/>
            </div>
    </>
  )
}
