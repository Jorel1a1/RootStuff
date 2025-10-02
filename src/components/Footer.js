import React from "react"
import Image from "next/image"
import ig from "../../public/images/icons/social/instagram.svg"
import fb from "../../public/images/icons/social/facebook.svg"
import telegram from "../../public/images/icons/social/telegram.svg"
import mail from "../../public/images/icons/social/mail.svg"

function Footer(props) {
  return (
    <div
      className={
        "sticky h-48 bg-root-red w-full z-[999]"
      }
    >
    <div className="pt-10 flex justify-around items-center">
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h6 className={"text-white font-semibold text-sm md:text-base"}>
          <div>
            <h2 className="font-bold">
              <center>Unwavering. Accountable. Collaborative.</center>
            </h2>
            <br></br>
            <h6 className={"text-gray-300 text-sm md:text-base"}></h6>
              <center>{`We are SUTD's student government, ready to serve.`}</center>
          </div>
        </h6>
      </div>
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h6
          className={
            "text-white font-bold text-sm md:text-base align-self: center"
          }
        >
          <center>FOLLOW US</center>
        </h6>
        <div className={"w-full inline-block mt-2 md:mt-6"}>
          <center>
            <a
              href={"https://www.facebook.com/groups/522995557746987/"}
              className={"mr-2 md:mr-4"}
            >
              <Image 
                src="/images/icons/social/facebook.svg"
                alt="facebook link"
                className={"h-6 w-6 inline-block md:h-8 md:w-8"}
                width={32}
                height={32}
              />
            </a>

            <a
              href={"mailto: studentrelations@studentgov.sutd.edu.sg"}
              className={"mr-2 md:mr-4"}
            >
              <Image
                src="/images/icons/social/mail.svg"
                alt="email link"
                className={"h-6 w-6 inline-block md:h-8 md:w-8"}
                width={32}
                height={32}
              />
            </a>

            <a href={"https://www.instagram.com/sutdlife"} target={"_blank"} rel="noreferrer">
              <Image 
                src="/images/icons/social/instagram.svg"
                alt="instagram link"
                className={"h-6 w-6 inline-block md:h-8 md:w-8"}
                width={32}
                height={32}
              />
            </a>
          </center>
        </div>
      </div>
      <div className={"h-3/5 w-1/4 flex flex-col"}>
        <h1 className={"text-white font-bold text-sm md:text-base"}>
          <center>SUTD STUDENT GOVERNMENT</center>
        </h1>
        <br></br>
        <center>
          <p className={"text-gray-200 m-0 text-xs md:text-base"}>
            8 Somapah Road,
          </p>
          <p className={"text-gray-200 m-0  text-xs md:text-base"}>
            Singapore 487372
          </p>
        </center>
      </div>
      </div>
    </div>
  )
}

export default Footer

/*import React from "react";

// TODO: Complete footer. Still incomplete and unoptimised for mobile.
export default function Footer() {
    return (
        <footer className="bg-gray-200 mt-32 pt-14 pb-20">
            <div className="section-container">
                <div className="flex justify-between">
                    <div>
                        <h1 className="text-4xl font-bold mb-4">ROOT</h1>
                        <p>We are SUTD's student government, read to serve.</p>
                        <h2 className="font-semibold">Listen. Collaborate. Advocate</h2>
                    </div>
                    <ul className="">
                        <li className="font-semibold text-lg mb-2">Explore</li>
                        <li className="py-1">Home</li>
                        <li className="py-1">About</li>
                        <li className="py-1">Resources</li>
                        <li className="py-1">Fifth Rows</li>
                        <li className="py-1">Committee</li>
                        <li className="py-1">Contact</li>
                    </ul>
                    <ul className="">
                        <li className="font-semibold text-lg mb-2">Follow</li>
                        <li className="py-1">Instagram</li>
                        <li className="py-1">Facebook</li>
                        <li className="py-1">Youtube</li>
                    </ul>
                </div>

                <h1 className="mt-8">&copy; 2021 Made by ROOTech.</h1>
            </div>
        </footer>
    )
}
*/
