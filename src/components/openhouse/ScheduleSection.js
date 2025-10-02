import React, { useState } from "react"
import { DiscordCard } from "./DiscordCard"

// px-10 md:px-20 lg:px-40
export const ScheduleSection = ({ discord }) => {
  const [render, setRender] = useState(discord)
  // const options = {
  //   weekday: "long",
  //   month: "long",
  //   day: "2-digit",
  // }

  // const openHouseDate = new Date(date)
  // const formattedDate = openHouseDate.toLocaleDateString("en-SG", options) // Thursday, 05 March
  // const formattedDateArray = formattedDate.split(" ")

  return (
    <>
      <div className={"w-full flex justify-center sm:mt-10 mt-8"}>
        <div className={"w-full flex-wrap justify-evenly flex max-w-screen-xl"}>
          {render.map((discord, index) => (
            <DiscordCard key={index} detail={discord} />
          ))}
        </div>
      </div>
    </>
  )
}
