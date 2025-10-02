import React, { useRef, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

import Logo from "../../../public/images/logo/sutd_logo_black.svg"

function MyNav() {
  // const [toggle, setToggle] = useState(false)
  const [hide, setHide] = useState(false)
  const ref = useRef(null)

  const handleClickOutside = event => {
    if (ref.current && !ref.current.contains(event.target)) {
      setHide(false)
    }
  }

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true)
    return () => {
      document.removeEventListener("click", handleClickOutside, true)
    }
  }, [])

  return (
    <div
      className={`w-full h-20 fixed z-10 py-4 flex uppercase tracking-wide font-medium text-lg justify-between items-center bg-white openhouse-nav`}
    >
      <div className={"w-1/10 ml-10 h-full"}>
        <Image src="/images/logo/sutd_logo_black.svg" alt="root logo" width={110} height={43}  />
      </div>
      <div className={`h-full w-1/2  flex justify-end items-center`}>
        <div
          className={`h-6 w-6 ${hide ? "hidden" : "flex"
            } flex-col justify-around cursor-pointer mr-10 md:hidden`}
          onClick={() => {
            setHide(!hide)
          }}
        >
          <div className={"h-1 w-full bg-oh-purple"}></div>
          <div className={"h-1 w-full bg-oh-purple"}></div>
          <div className={"h-1 w-full bg-oh-purple"}></div>
        </div>

        <div
          className={`transition-transform duration-500 ease-in-out ${hide ? "transform translate-x-0" : "transform  translate-x-full"
            } absolute top-0 bg-oh-purple w-vw-1/2 h-screen flex flex-col items-center`}
          ref={ref}
        >
          <div
            className={
              "h-1/3 w-full flex flex-col items-center justify-between mt-6"
            }
          >
            <div
              className={`top-4 h-6 w-6 flex flex-col mb-4 justify-around cursor-pointer transition-transform delay-300 duration-100 ease-in-out ${hide ? "transform translate-x-0" : "transform  translate-x-full"
                }`}
              onClick={() => {
                setHide(!hide)
              }}
            >
              <div className={"h-1 w-full bg-white"}></div>
              <div className={"h-1 w-full bg-white"}></div>
              <div className={"h-1 w-full bg-white"}></div>
            </div>
            <Link
              href={"/openhouse/home"}
              className={`no-underline text-oh-black openhouse-link transition transform delay-100 duration-700 ease-out ${hide
                ? "transform translate-x-0 "
                : "transform  translate-x-full"
                }`}
            >
              Home
            </Link>
            <Link
              href={"/openhouse/fifthrow"}
              className={`no-underline text-oh-black openhouse-link transition-transform delay-300 duration-700 ease-out ${hide ? "transform translate-x-0" : "transform  translate-x-full"
                }`}
            >
              Fifth Rows
            </Link>
            <Link
              href={"/openhouse/schedule"}
              className={`no-underline text-oh-black openhouse-link transition-transform delay-300 duration-700 ease-out ${hide ? "transform translate-x-0" : "transform  translate-x-full"
                }`}
            >
              Discord
            </Link>
            <Link
              href={"/openhouse/past-events"}
              className={`no-underline text-oh-black openhouse-link transition-transform delay-300 duration-700 ease-out ${hide ? "transform translate-x-0" : "transform  translate-x-full"
                }`}
            >
              Past Events
            </Link>
          </div>
        </div>

        <nav
          className={`hidden md:flex w-full h-full mr-10 items-center justify-around`}
        >
          <Link
            href={"/openhouse/home"}
            className={"no-underline text-oh-black openhouse-link"}
          >
            Home
          </Link>
          <Link
            href={"/openhouse/fifthrow"}
            className={"no-underline text-oh-black openhouse-link"}
          >
            Fifth Rows
          </Link>
          <Link
            href={"/openhouse/schedule"}
            className={"no-underline text-oh-black openhouse-link"}
          >
            Discord
          </Link>
          <Link
            href={"/openhouse/past-events"}
            className={"no-underline text-oh-black openhouse-link"}
          >
            Past Events
          </Link>
        </nav>
      </div>
    </div>
  )
}

export default MyNav
