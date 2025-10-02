import React, { useState } from "react"
import Head from 'next/head'
import Link from 'next/link'

import Layout from "../components/Layout"
import { CopyToClipboard } from "react-copy-to-clipboard"
import Alert from "../components/alert"

function Calendar(props) {
  const [display, setDisplay] = useState(false)

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <title>SUTD EVENT CALENDAR</title>
      </Head>
      <Layout>
        <section>
          <div className={"first-section-container relative"}>
            <h2 className={"gray-heading"}>SUTD Event</h2>
            <h1 className={"page-title"}>Calendar</h1>
          </div>
        </section>
        <section className={"mt-10"}>
          <div className={"section-container"}>
            <iframe
              src={
                "https://outlook.office365.com/owa/calendar/08e1ad9db5bb44c5b0ad99e5ea018b87@studentgov.sutd.edu.sg/6549e1aee62d423399d0697c89f23f968808996773513100570/calendar.html"
              }
              className={"h-screen rounded-xl w-full"}
            />
          </div>
        </section>

        <section className={"mt-10"}>
          <div className={"section-container"}>
            <h2
              className={
                "text-4xl border-b-4 h-12 border-black font-bold tracking-tight"
              }
            >
              How To Subscribe
            </h2>
          </div>
          <section
            className={"section-container flex flex-wrap justify-around"}
          >
            <a
              href={
                "https://support.microsoft.com/en-us/office/import-or-subscribe-to-a-calendar-in-outlook-on-the-web-503ffaf6-7b86-44fe-8dd6-8099d95f38df"
              }
              target={"_blank"}
              rel="noreferrer"
              className="btn border-2 border-root-red bg-root-red flex items-center w-80 mt-6 justify-center"
            >
              Import to outlook
            </a>
            <a
              href={
                "https://support.google.com/calendar/answer/37118?co=GENIE.Platform%3DDesktop&hl=en"
              }
              target={"_blank"}
              rel="noreferrer"
              className="btn border-2 border-root-red bg-root-red flex items-center w-80 mt-6 justify-center"
            >
              Import to Gmail
            </a>
            <a
              href={
                "https://support.apple.com/en-gb/guide/calendar/icl1023/mac"
              }
              target={"_blank"}
              rel="noreferrer"
              className="btn border-2 border-root-red bg-root-red flex items-center w-80 mt-6 justify-center"
            >
              Import to Apple Calendar
            </a>
            <CopyToClipboard
              text={
                "https://outlook.office365.com/owa/calendar/08e1ad9db5bb44c5b0ad99e5ea018b87@studentgov.sutd.edu.sg/6549e1aee62d423399d0697c89f23f968808996773513100570/calendar.ics"
              }
              onCopy={() => {
                setDisplay(true)
              }}
            >
              <button className="btn border-2 border-root-red bg-root-red flex items-center w-80 mt-6 justify-center">
                Copy ics link
              </button>
            </CopyToClipboard>
          </section>
        </section>
        <section className="mt-10 section-container">
          <h2
            className={
              "text-4xl border-b-4 h-12 border-black font-bold tracking-tight"
            }
          >
            Add Your Events
          </h2>
          <section
            className={"section-container flex flex-wrap justify-around"}
          >
            <Link href={"/contact"} passHref>
              <button className="btn border-2 border-root-red bg-root-red flex items-center w-80 mt-6 justify-center">
                Contact Us
              </button>
            </Link>
          </section>
        </section>
      </Layout>
      {display && <Alert setDisplay={setDisplay} display={display} />}
    </>
  )
}

export default Calendar
