import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/router"
import rootLogo from "../../public/images/logo/root_logo_white.png"
import DropDown from "./DropDown"
import ResourcesDropDown from "./ResourcesDropDown"
import { useAppContext } from "../context/state"

export default function Navigation() {
  // Changes navbar between mobile/desktop view
  const [navState, setNavState] = useState(false)
  const [showServices, setShowServices] = useState(false)
  const [showResources, setShowResources] = useState(false)
  const ref = useRef(null)
  const router = useRouter();
  const {setCategory} = useAppContext();

  const handleResourceClick = () => {
      setCategory("")
      router.push("/resources")
  }

  return (
    <>
      <nav className="fixed w-full bg-root-red py-4 z-999">
        <div className="flex justify-end md:justify-right items-center px-6 lg:mx-40 h-10">
          <div className="w-14 absolute lg:left-20 xl:left-48 left-5">
            <Link href="/" passHref>
                <a>
                  <Image src={rootLogo} alt="ROOT Logo" />
                </a>
            </Link>
          </div>
          <button
            className="md:hidden text-white cursor-pointer"
            onClick={() => setNavState(!navState)}
          >
            {navState ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8h16M4 16h16"
                ></path>
              </svg>
            )}
          </button>
            <ul className="text-white hidden md:flex">
              <li className="nav-link"
                onMouseEnter={() => {
                  // setShowResources(!showResources)
                }}
                onMouseLeave={() => {
                  // setShowResources(!showResources)
                }}
              >
                <a className="cursor-pointer" onClick={handleResourceClick} >Resources</a>
                {showResources ? (
                  <ResourcesDropDown
                    titleList={["events", "finance", "student-orgs", "guidelines", "it-help", "archives"]}
                  />
                ) : (<React.Fragment />)
                }
              </li>
              <li className="nav-link">
                <Link href="/student-life/stu-org-directory">Student Organisations</Link>
              </li>
              <li className="nav-link"
                onMouseEnter={() => {
                  setShowServices(!showServices)
                }}
                onMouseLeave={() => {
                  setShowServices(!showServices)
                }}
              >
                <div className="" ref={ref}
                >
                  <a className="cursor-pointer">Services</a>
                  {showServices && (
                    //<DropDown hrefList={["/sutdfamily", "/locker-booking", "/night-fiesta"]} titleList={["SUTD Family", "Locker Booking", "Night Fiesta"]} />
                    <DropDown hrefList={["/sutdfamily", "/locker-booking", "/rootstore/home"]} titleList={["SUTD Family", "Locker Booking", "Root Store"]} />
                  )}
                </div>
              </li>
              <li className="nav-link">
                <Link href="/about">About Us</Link>
              </li>
              <li className="nav-link">
                <Link href="/contact"><a>Contact Us</a></Link>
              </li>
            </ul >
          </div>
      </nav >
      {navState && (
        <div className="fixed z-999 bg-root-red mt-16 p-10 w-full text-right">
          <ul className="text-white flex flex-col">
            <li className="nav-link">
              <Link href="/about"><a>About Us</a></Link>
            </li>
            <li className="nav-link">
              <Link href="/resources"><a>Resources</a></Link>
            </li>
            <li className="nav-link">
              <Link href="/student-life/stu-org-directory">Student Organisations</Link>

            </li>
            <li className={"nav-link"}>
              <Link href={"/sutdfamily"}><a>SUTD Family</a></Link>
            </li>
            <li className="nav-link">
              <Link href={"/locker-booking"}><a>Locker Booking</a></Link>
            </li>
            {/*<li className={"nav-link"}>
              <Link href={"/night-fiesta"}><a>Night Fiesta</a></Link>
            </li>*/}
            <li className="nav-link">
              <Link href="/contact"><a>Contact Us</a></Link>
            </li>
          </ul>
        </div>
      )
      }
    </>
  )
}

