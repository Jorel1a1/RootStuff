import React from "react";
import Image from "next/image";


// for landing page quick access resource cards
export default function AboutIndividualFrame({ picture, name, position}) {
    return (
    <div className="flex flex-col text-white items-center">
            <div className="w-[150px] sm:w-[200px] 2xl:w-[300px]">
                <div className="indivpic self-center h-[150px] sm:h-[200px] 2xl:h-[300px] relative mb-3 overflow-hidden">
                    <Image src={picture} layout="fill"/>
                </div>
                <div className="md:text-lg font-bold text-center md:text-left">{name}</div> 
                <div className="text-sm md:text-md text-center md:text-left">{position}</div> 
            </div>
    </div>
    );
}
