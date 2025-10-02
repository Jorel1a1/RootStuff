import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react"
import Image from 'next/image'

import profile from "../../../public/images/icons/social/user.png"
import mail_icon from "../../../public/images/icons/social/email.png"
import Tele from "./telelink.js"
import Ig from "./iglink.js"

function MyModal({ change, detail, clusterName }) {
  const ref = useRef(null)

  const handleClickOutside = useCallback(event => {
    if (ref.current && !ref.current.contains(event.target)) {
      change(false)
    }
  }, [change])

  

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true)
    return () => {
      document.removeEventListener("click", handleClickOutside, true)
    }
  }, [handleClickOutside])

  const [size, setSize] = useState(0)
  useLayoutEffect(() => {
    function updateSize() {
      if (window.innerWidth < 628) {
        setSize(((window.innerWidth * 0.64) / 16) * 9)
      } else {
        setSize(((window.innerWidth * 0.48) / 16) * 9)
      }
    }
    window.addEventListener("resize", updateSize)
    updateSize()
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  return (
    <div
      className={
        "fixed flex justify-center items-center w-screen h-screen bg-black top-0 left-0 bg-opacity-80 z-999"
      }
    >
      <div
        className={`relative w-4/5 h-auto max-h-4/5 bg-oh-white rounded-2xl flex-col max-w-screen-xl overflow-y-scroll overscroll-contain`}
        ref={ref}
      >
        <div className={"flex h-auto justify-end"}>
          <button
            type="button"
            className={"w-6 h-6 md:w-8 md:h-8 mr-5 mt-3 rounded-md "}
            onClick={() => change(false)}
          >
            <span
              aria-hidden="true"
              className={"text-lg md:text-2xl text-oh-purple"}
            >
              x
            </span>
          </button>
        </div>

        <div className={"flex justify-center w-full h-auto mt-2"}>
          {detail["Video"] && (
            <iframe
              className={"w-4/5 md:3/5 rounded-2xl"}
              src={detail["Video"]}
              allowFullScreen={true}
              style={{ height: size }}
            ></iframe>
          )}
        </div>
        
        {/* CLUB DETAILS */}
        <div className={"flex h-auto justify-center my-8"}>
          <div className={"w-4/5 h-auto"}>
                        <div className="flex justify-between pb-4 border-b-gray-500 border-b-2">
            <h2
              className={
                "text-2xl md:text-4xl font-bold "
              }
            >
              {detail["Club Name"]}
            </h2>
            <p className="rounded-lg bg-root-red text-oh-white py-2 px-6 uppercase openhouse-p font-extrabold md:text-lg sm:text-md text-xs flex items-center">
              {clusterName}
            </p>
            </div>
            <h3 className="mb-3 mt-6 font-bold uppercase sm:text-xl text-md">
              Description
            </h3>
            <p
              className={
                "h-auto w-full openhouse-p md:text-lg sm:text-md text-sm"
              }
            >
              {detail["Club Description"]}
            </p>
          </div>
        </div>

        {/* SCHEDULE */}
        <div
          className={
            "flex h-auto justify-center my-8 flex-wrap lg:whitespace-pre-wrap"
          }
        >
          <div
            className={
              "w-4/5 flex flex-wrap flex-row justify-between"
            }
          >
            <h3 className={"mb-3 font-bold uppercase sm:text-xl text-md"}>
              Schedule
            </h3>
            <div className={"w-full break-words"}>
              <p
                className={
                  "w-2/3 h-auto break-words inline-block md:text-lg sm:text-md text-sm openhouse-p"
                }
              >
                {detail["Club Schedule"]}
              </p>
            </div>
          </div>
        </div>

        {/* POC */}
        <div
          className={
            "flex h-auto justify-center my-8 flex-wrap lg:whitespace-pre-wrap"
          }
        >
          <div
            className={
              "w-4/5 flex flex-wrap flex-row justify-between"
            }
          >
            <h3 className={"mb-2 font-bold uppercase sm:text-xl text-md"}>
              Person-Of-Contact
            </h3>
            {/* President's Name */}
            <div className={"my-2 w-full flex items-center"}>
              <div className="w-4 md:w-6">
                <Image src={profile} alt="profile picture" />
              </div>
               <a
                href={detail["Club President's Telegram Handle"]}
                target="_blank"
                rel="noreferrer"
                className="ml-2 md:ml-4 openhouse-p md:text-lg sm:text-md text-sm hover:text-oh-purple cursor-pointer transition-colors duration-200"
              >
                {detail["Club President"]}
              </a>
            </div>
            {/* Email */}
            <div className={"mt-2 w-full flex items-center"}>
              <div className={"w-4 md:w-6"}>
                <Image src={mail_icon} alt="mail icon" />
              </div>
              <a
                href={"mailto:" + detail["Email"]}
                className={
                  "w-4/5 h-auto break-words ml-2 md:ml-4 openhouse-p hover:text-oh-purple md:text-lg sm:text-md text-sm"
                }
              >
                {detail["Email"]}
              </a>
            </div>
          </div>
        </div>

        {/* SOCIAL MEDIA */}
        <div
          className={
            "flex h-auto justify-center my-8 flex-wrap lg:whitespace-pre-wrap"
          }
        >
          <div className={"w-4/5 justify-between "}>
            <h3 className="mb-4 font-bold uppercase sm:text-xl text-md">
              Follow us on social media
            </h3>
            <div className="flex flex-wrap flex-row">
              {/* Instagram */}
              <Ig detail={detail} text={detail["Instagram"]} />
              {/* Facebook */}
              {detail["Facebook"] && (
                <a
                  href={detail["Facebook"]}
                  target={"_blank"}
                  rel="noreferrer"
                  className={"mr-2 md:mr-4"}
                >
                  <Image src="/images/icons/social/facebook.svg" alt="facebook link" width={32} height={32} />
                </a>
              )}
              {/* Telegram */}
              <Tele
                detail={detail}
                text={detail["Telegram Group"]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyModal
