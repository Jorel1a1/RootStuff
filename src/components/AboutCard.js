import React from "react";
import { Card } from "antd";
import Image from "next/image";

// for landing page quick access resource cards
export default function AboutCard({ icon, title, description }) {
    return (
        <Card
            hoverable
            className="cursor-default aboutcard"
            style={{ display: "flex", alignItems: "stretch", width: "100%" }}
        >
            <div className="p-3 2xl:p-10 flex-row md:flex-row flex h-full 2xl:text-lg ">
                {/* <div className="md:mr-10 flex-row md:flex-row justify-center flex md:max-w-xs">
                    
                </div> */}
                <div className="card-content flex-grow flex flex-col justify-center">
                    <div className="justify-center flex mb-8">
                        <div className="w-[240px] h-[240px] 2xl:w-[300px] 2xl:h-[300px] relative rounded-lg overflow-hidden">
                            <Image alt={title} src={icon} layout="fill" objectFit="cover" />
                        </div>
                    </div>
                    <p className="font-bold text-xl md:text-md text-center md:text-left md:mb-3 mb-5 mt-10 md:mt-0">
                        {title}
                    </p>
                    <p>{description}</p>
                </div>
            </div>
        </Card>
    );
}
