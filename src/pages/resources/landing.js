import React, { useState } from "react"
import Image from "next/image"
import { Card } from "antd"
import { useAppContext } from "../../context/state"

import eventsBanner from "../../../public/images/resources/banners/events.jpg"
import financeBanner from "../../../public/images/resources/banners/finance.jpg"
import stuorgBanner from "../../../public/images/resources/banners/stuorgs.jpg"
import guidelinesBanner from "../../../public/images/resources/banners/guidelines.jpg"
import ithelpBanner from "../../../public/images/resources/banners/ithelp.jpg"
import archivesBanner from "../../../public/images/resources/banners/archives.jpg"


export default function Landing() {
    const {Meta} = Card
    const {setCategory} = useAppContext()
    return (
        <>
            <div className="section-container">
                <section className="grid-cols-2 grid gap-20">
                    <Card className={"cursor-pointer"} onClick={() => setCategory("events")} cover={<div className="relative w-[250px] h-[150px]"><Image src={eventsBanner} layout="fill" objectFit="cover"/></div>}><Meta title={"Events"}/> </Card>
                    <Card className={"cursor-pointer"} onClick={() => setCategory("finance")} cover={<div className="relative w-[250px] h-[150px]"><Image src={financeBanner} layout="fill" objectFit="cover"/></div>}> <Meta title={"Finance"} /> </Card>
                    <Card className={"cursor-pointer"} onClick={() => setCategory("student-orgs")} cover={<div className="relative w-[250px] h-[150px]"><Image src={stuorgBanner} layout="fill" objectFit="cover"/></div>}> <Meta title={"Student Organisations"} /> </Card>
                    <Card className={"cursor-pointer"} onClick={() => setCategory("guidelines")} cover={<div className="relative w-[250px] h-[150px]"><Image src={guidelinesBanner} layout="fill" objectFit="cover"/></div>}><Meta title={"Guidelines"} /> </Card>
                    <Card className={"cursor-pointer"} onClick={() => setCategory("it-help")} cover={<div className="relative w-[250px] h-[150px]"><Image src={ithelpBanner} layout="fill" objectFit="cover"/></div>}><Meta title={"IT Help"}/> </Card>
                    <Card className={"cursor-pointer"} onClick={() => setCategory("archives")} cover={<div className="relative w-[250px] h-[150px]"><Image src={archivesBanner} layout="fill" objectFit="cover"/></div>}><Meta title={"Archives"}/> </Card>
                </section>
            </div>
        </>
    )
}
