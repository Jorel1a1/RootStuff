import React from "react"
import Image from 'next/image'

function Tele({ detail, text }) {
  if (text === "") {
    return (
      <>

      </>
    )
  } else
    return (
      <>
              <a
                href={detail["Telegram Group"]}
                target={"_blank"}
                rel="noreferrer"
                className={"mr-2 md:mr-4"}
              >
                <Image src="/images/icons/social/telegramsolid.svg" alt="telegram link" width={24} height={24} />
              </a>
      </>
    )
}

export default Tele
