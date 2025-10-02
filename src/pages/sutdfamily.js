import React, { useState, useRef } from "react"
import Head from "next/head"
import Link from "next/link"
import sutd from "../../public/images/sutdfamily/Liquid-Cheese.svg"

function SutdFamily(props) {
  const [loading, setLoading] = useState(false)
  const [status, setStaus] = useState(1)
  const [display, setDisplay] = useState(false)
  const [match, setMatch] = useState(false)
  const [user, setUser] = useState(true) // true to render for student false to render for staff
  const axios = require("axios")
  const inputRef = useRef(null)

  const makeRequest = () => {
    setLoading(true)
    let site
    let data
    if (user) {
      site = "/api/sutdFamily/student"
      data = { studentID: inputRef.current.value }
    } else {
      site = "/api/sutdFamily/staff"
      data = { staffID: inputRef.current.value }
    }

    axios
      .post(site, data, { crossDomain: true, method: "POST" })
      .then(function (response) {
        // handle success
        setStaus(2)
      })
      .catch(function (error, response) {
        // handle error
        if (error.response) {
          setStaus(3)
        } else {
          //unknow error
          setStaus(4)
        }

        setLoading(false)
      })
  }
  const validate = e => {
    let regex
    if (user) {
      regex = "100\\d{4}"
    } else {
      regex = "^[A-Za-z0-9._%+-]+@sutd.edu.sg$"
    }
    if (e.target.value.match(regex)) {
      setDisplay(false)
      setMatch(true)
    } else if (e.target.value === "") {
      setDisplay(false)
    } else {
      setDisplay(true)
      setMatch(false)
    }
  }

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <title>SUTD Family Chat Invitation</title>

        <link rel="canonical" href="https://root.sutd.edu.sg/" />
      </Head>
      <div
        className={
          "flex justify-center items-center h-screen w-screen bg-center bg-cover filter bg-[url('/images/sutdfamily/Liquid-Cheese.svg')] "
        }
      >
        <div className={"w-4/5 md:2/3 max-w-4xl h-auto "}>
          <form
            onSubmit={e => {
              e.preventDefault()
              makeRequest()
            }}
            className={
              "w-full items-center justify-center flex flex-col py-4 rounded-xl"
            }
          >
            <p
              className={
                "text-3xl font-bold tracking-wider mb-2 text-center text-white"
              }
            >
              Welcome to SUTD Family
            </p>
            <div className={"w-full flex justify-center my-2 "}>
              <div
                className={`btn border-2 border-root-red p-2 sm:px-4 mx-2 cursor-pointer ${user ? "bg-root-red " : "text-black bg-white"
                  }`}
                onClick={() => {
                  setUser(false)
                }}
              >
                <span className={`${!user ? "text-black" : "text-white"}`}>I am Staff</span>
              </div>
              <div
                className={`btn border-2 border-root-red p-2 sm:px-4 mx-2 cursor-pointer ${!user ? "bg-root-red" : "text-black bg-white"
                  }`}
                onClick={() => {
                  setUser(true)
                }}
              >
                <span className={`${user ? "text-black" : "text-white"}`}>I am Student</span>
              </div>
            </div>
            {status === 1 ? (
              <div className={"w-full flex flex-col items-center"}>
                <p
                  className={
                    "text-center w-3/4 my-2 tracking-tight text-white "
                  }
                >
                  Please enter your {user ? "student ID" : "staff email"} and an
                  email will be sent to your email with the invitation link to
                  the SUTD Family chat
                </p>
                <div className={"m-4 "}>
                  <label htmlFor="studentID" className={"mr-2 text-white"}>
                    {user ? "Student ID" : "Staff Email"}
                  </label>
                  <input
                    type="text"
                    className={
                      "border-2 border-root-red rounded-xl pl-2 md:w-36 w-24"
                    }
                    id="studentID"
                    name="studentID"
                    onChange={event => {
                      validate(event)
                    }}
                    ref={inputRef}
                  />
                  <br></br>
                  {display && (
                    <p className={"text-yellow-200 text-center mt-2"}>
                      This is an invalid {user ? "ID" : "email"}
                    </p>
                  )}
                </div>
                {loading ? (
                  <button
                    type="submit"
                    className={
                      "btn border-2 border-root-red bg-root-red w-auto px-3 cursor-pointer"
                    }
                    disabled
                  >
                    <svg
                      className="animate-spin my-2 mr-3 h-5 w-5 text-white inline-block"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing
                  </button>
                ) : (
                  <input
                    type={"submit"}
                    className={
                      "btn border-2 border-root-red bg-root-red w-auto px-3 py-1"
                    }
                    disabled={!match}
                  />
                )}
              </div>
            ) : status === 2 ? (
              <div className={"w-full flex flex-col items-center"}>
                <p className={"text-center w-3/4 my-2 text-white"}>
                  An email containing the invitation link has been sent to your
                  school email. Please Check!
                </p>
                <Link
                  href={"/"}
                  className={
                    "btn bg-root-red border-root-red border-2 w-auto px-3 py-2 "
                  }
                >
                  Back to Main site
                </Link>
              </div>
            ) : status === 3 ? (
              <div className={"w-full flex flex-col items-center"}>
                <p className={"text-center w-3/4 my-2 text-white"}>
                  ID is Invalid
                </p>
                <Link
                  href={"/"}
                  className={
                    "btn bg-root-red border-root-red border-2 w-auto px-3 py-2 "
                  }
                >
                  Back to Main site
                </Link>
              </div>
            ) : (
              <div className={"w-full flex flex-col items-center"}>
                <p className={"text-center w-3/4 my-2 text-white"}>
                  Unknown error has occurred
                </p>
                <Link
                  href={"/contact"}
                  className={
                    "btn bg-root-red border-root-red border-2 w-auto px-3 py-2  "
                  }
                >
                  Contact Us
                </Link>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  )
}

export default SutdFamily
