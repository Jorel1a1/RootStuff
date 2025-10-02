import React from "react"
import Image from 'next/image'

export const DiscordCard = ({ detail }) => {
  return (
    <>
      <div className="md:my-8 sm:my-4 sm:mx-2 mx-8 my-2 sm:w-1/6 sm:h-110 w-full rounded-3xl overflow-hidden bg-oh-discord-card text-center">
        <Image className="w-full sm:h-60 object-cover" alt="discord pic" src={`${detail["pic"]}`}/>
        <div className="sm:px-6 sm:py-4 px-4 py-2">
          <div className="md:text-2xl sm:text-lg text-md sm:my-2 openhouse-link">{detail.name}</div>
          <div className="md:text-xl sm:text-lg text-md sm:mb-8 mb-4 openhouse-link">
            {detail.pillar}, {detail.year_of_study}
          </div>
          <p className="text-oh-black md:text-lg text-sm openhouse-p mb-2"><span className="font-bold">Fifth Rows:</span><br></br> {detail.fifthrow}</p>
          <p className="text-oh-black md:text-lg text-sm openhouse-p">
            <span classNameName="font-bold">Previously From:</span> <br></br> {detail.prev_from}
          </p>
        </div>
      </div>
    </>
  )
}
