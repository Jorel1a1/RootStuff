import React from "react"
import Image from 'next/image'
import ig from "../../../public/images/icons/social/instagram.png"

function Ig({ detail, text }) {
  if (text === "") {
    return (
      <>

      </>
    )
  } else
    return (
      <>
              <a
                href={detail["Instagram"]}
                target={"_blank"}
                rel="noreferrer"
                className={"mr-2 md:mr-4"}
              >
                <Image src="/images/icons/social/instagramsolid.svg" alt="instagram link" width={24} height={24} />
              </a>
      </>
    )
}

export default Ig
