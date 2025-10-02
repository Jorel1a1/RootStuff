import React from "react"
import Image from "next/image"
import ig from "../../../public/images/icons/social/instagram.svg"
import fb from "../../../public/images/icons/social/facebook.svg"
import telegram from "../../../public/images/icons/social/telegram.svg"
import yt from "../../../public/images/icons/social/youtube.svg"

function Footer(props) {
  return (
    <div
      className={
        "flex justify-around items-center h-48 bg-oh-purple w-full mt-20"
      }
    >
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h6 className={"text-white font-bold text-sm md:text-base"}>
          SUTD Student Government
        </h6>

        <p className={"text-gray-200 m-0 text-xs md:text-base"}>
          8 Somapah Road
        </p>
        <p className={"text-gray-200 m-0 text-xs md:text-base"}>487372</p>
      </div>
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h6 className={"text-white font-bold text-sm md:text-base"}>
          Follow Us
        </h6>
        <div className={"w-full inline-block mt-2 md:mt-6"}>
          <a
            href={"https://t.me/+URZGZyOxmdVkOTNl"}
            className={"mr-2 md:mr-4"}
          >
            <Image
              src="/images/icons/social/telegram.svg"
              alt="telegram link"
              width={32} height={32}
              className={"h-6 w-6 inline-block md:h-8 md:w-8"}
            />
          </a>
          <a href={"https://www.instagram.com/sutdlife"} target={"_blank"} rel="noreferrer" className={"mr-2 md:mr-4"}>
            <Image src="/images/icons/social/instagram.svg" alt="instagram link" width={32} height={32} className={"h-6 w-6 inline-block md:h-8 md:w-8"} />
          </a>
          <a href={"https://www.youtube.com/channel/UCWQAI3RDoz_-cPHHr_4thcQ"} target={"_blank"} rel="noreferrer">
            <Image src="/images/icons/social/youtube.svg" alt="youtube link" width={32} height={32} className={"h-6 w-6 inline-block md:h-8 md:w-8"} />
          </a>
        </div>
      </div>
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h6 className={"text-white font-bold text-sm md:text-base"}>
          Contact Us
        </h6>

        <a
          className={
            "text-gray-200 no-underline m-0 hover:text-gray-200 text-xs md:text-base overflow-x-scroll"
          }
          href={"mailto:media_marketing@studentgov.sutd.edu.sg"}
        >
          media_marketing@studentgov.sutd.edu.sg
        </a>
      </div>
    </div>
  )
}

export default Footer
