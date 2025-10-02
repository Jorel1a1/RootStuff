import React, { useState } from "react"
import Head from 'next/head'
import Image from 'next/image'

import Layout from "../components/Layout"
import DownloadCard from "../components/resources/DownloadCard"
import OldNavigation from "../components/OldNavigation"
// import { fileType } from '../content/consts';
import resources from "../content/resources.json"
import fifthrows from "../content/fifthrow_unused.json"
import financeGuideline from "../../public/images/resources/finance/Finance_Briefing_Summary_09Apr2021-1.png"
import financeGuideline2 from "../../public/images/resources/finance/Finance_Briefing_Summary_09Apr2021-2.png"
import events from "../../public/images/resources/events/events_edited.png"
import fifthrowGuideLine1 from "../../public/images/resources/fifthrow/Club_progression_edited.png"
import fifthrowGuideLine2 from "../../public/images/resources/fifthrow/email_etiquette.png"
import fifthrowGuideLine3 from "../../public/images/resources/fifthrow/important_contacts_edited.png"
import fifthrowGuideLine4 from "../../public/images/resources/fifthrow/pulse_check_edited.png"

import itservice from "../../public/images/resources/it/it-help-image.png"

import Footer from "../components/Footer"

const navItems = ["Events", "Finance", "Student Orgs", "Guidelines", "IT Help", "Archives"]

export default function Resources() {
  const [category, setCategory] = useState("events")
  const [eventExpand, setEventExpand] = useState(null)

  console.log(category)
  console.log(resources[category])
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <title>ROOT | Resources</title>
        <link rel="canonical" href="https://root.sutd.edu.sg/resources" />
      </Head>
      <Layout>
        <section>
          <div className="first-section-container relative">
            <h2 className="gray-heading">Student Life</h2>
            <h1 className="page-title">Resources</h1>
            <OldNavigation
              navItems={navItems}
              category={category}
              setCategory={setCategory}
            />
          </div>
        </section>
        {category === "it-help" && (
          <section className="py-24">
            <div className="section-container relative m-auto" style={{ width: '377px', height: '942px' }}>
              <Image
                src={itservice}
                layout="fill"
                alt=" "
              />
            </div>
          </section>
        )}
        {category === "events" && (
          <section className="py-24">
            <div className="section-container mb-4">
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fevents_edited.3d64e774.png&w=3840&q=75" target="_blank" rel="noreferrer">
                <Image src={events} alt="Events guideline" />
              </a>
            </div>
            <div className="section-container">
              {/* Starting an event */}
              <div className="grid grid-cols-3">
                <div className="col-span-3 md:col-span-1 relative">
                  <h2 className="mt-8 shadow-header right-0">
                    Starting an Event
                  </h2>
                  <h2 className="heading capitalize">
                    Got an idea for an event?
                  </h2>
                </div>
                <div className="col-span-3 md:col-span-2 pl-12">
                  <ul>
                    <li
                      className={`list ${eventExpand === "ie" && "text-red-900"
                        }`}
                      onClick={() =>
                        eventExpand === "ie"
                          ? setEventExpand(null)
                          : setEventExpand("ie")
                      }
                      key="internal"
                    >
                      <span className="text-lg mr-3">01</span>
                      <span className="text-2xl font-medium">
                        Internal Event
                      </span>
                    </li>
                    {eventExpand === "ie" && (
                      <div className="pl-8 pb-8">
                        <p>
                          An internal event is <b>open to SUTD students</b> and{" "}
                          <b>generates income</b> (i.e. bazaar, ticketing,
                          performance fee, donation).
                        </p>
                        <div className="p-4 my-6 bg-gray-200">
                          Requirement: <b>Event Proposal Form (EPF)</b>
                        </div>
                        <p>
                          <ol className="list-decimal ml-6">
                            <li>
                              Submit EPF to{" "}
                              <span className="text-blue-700 underline">
                                <a href="mailto:events@studentgov.sutd.edu.sg">
                                  Events
                                </a>
                              </span>
                              .
                            </li>
                            <li>
                              CC your respective Cluster Representative{" "}
                              <b>4 weeks in advance</b> via email titled:{" "}
                              <span>[EPF] Event Name</span>
                            </li>
                            <li>
                              Wait for approval by <b>Events</b>,{" "}
                              <b>Office of Student Life</b> and{" "}
                              <b>Facilities</b>.
                            </li>
                            <li>Prepare for your event</li>
                            <li>Execute your event</li>
                            <li>Post-event management</li>
                          </ol>
                        </p>
                        <br />
                        <p>
                          <b className="uppercase">Preparing for your Event</b>
                          <br />
                          <ul className="list-disc ml-6">
                            <li>Publicise your event</li>
                            <li>
                              Should there be a need to borrow equipment from
                              Student Government, email{" "}
                              <span className="text-blue-700 underline">
                                <a href="mailto:events@studentgov.sutd.edu.sg">
                                  Events
                                </a>
                              </span>
                              .
                            </li>
                            <li>
                              If sound system is needed, email{" "}
                              <span className="text-blue-700 underline">
                                <a href="mailto:sutdbands@club.sutd.edu.sg">
                                  SUTD Bands
                                </a>
                              </span>{" "}
                              <b>1 month in advance</b>.
                            </li>
                          </ul>
                        </p>
                      </div>
                    )}
                    <li
                      className={`list ${eventExpand === "ee" && "text-red-900"
                        }`}
                      onClick={() =>
                        eventExpand === "ee"
                          ? setEventExpand(null)
                          : setEventExpand("ee")
                      }
                      key="external"
                    >
                      <span className="text-lg mr-3">02</span>
                      <span className="text-2xl font-medium">
                        External Event
                      </span>
                    </li>
                    {eventExpand === "ee" && (
                      <div className="pl-8 pb-8">
                        <p>
                          An external event refers to activities{" "}
                          <b>outside of school</b> (i.e. external performances).
                        </p>
                        <div className="p-4 mt-6 bg-gray-200">
                          Requirement: <b>External Activity Form (EAF)</b>
                        </div>
                      </div>
                    )}
                    <li
                      className={`list ${eventExpand === "cp" && "text-red-900"
                        }`}
                      onClick={() =>
                        eventExpand === "cp"
                          ? setEventExpand(null)
                          : setEventExpand("cp")
                      }
                      key="competition"
                    >
                      <span className="text-lg mr-3">03</span>
                      <span className="text-2xl font-medium">Competition</span>
                    </li>
                    {eventExpand === "cp" && (
                      <div className="pl-8 pb-8">
                        <div className="p-4 bg-gray-200">
                          Requirement: <b>Competition Form</b>
                        </div>
                      </div>
                    )}
                  </ul>
                </div>
              </div>

              {/* Publicising an event */}
            </div>
          </section>
        )}

        {category === "finance" && (
          <section className="py-24">
            <div className="section-container">
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FFinance_Briefing_Summary_09Apr2021-1.cafaa03e.png&w=3840&q=75" target="_blank" rel="noreferrer">
                <Image
                  src={financeGuideline}
                  alt="Contact ROOT Finance for Finance Guidelines"
                />
              </a>
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FFinance_Briefing_Summary_09Apr2021-2.99947698.png&w=3840&q=75" target="_blank" rel="noreferrer">
                <Image
                  src={financeGuideline2}
                  alt="Contact ROOT Finance for Finance Guidelines"
                />
              </a>
            </div>
          </section>
        )}
        {category === "student-orgs" && (
          <section className="py-24">
            <div className="section-container flex flex-wrap justify-around">
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FClub_progression_edited.a3d63c7d.png&w=3840&q=75" target="_blank" rel="noreferrer" className={"md:w-2/5"}>
                <Image src={fifthrowGuideLine1} alt="Fifth row guideline 1" />
              </a>
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Femail_etiquette.d9a6b667.png&w=1920&q=75" target="_blank" rel="noreferrer" className={"md:w-2/5"}>
                <Image src={fifthrowGuideLine2} alt="Fifth row guideline 2" />
              </a>
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fimportant_contacts_edited.1a0b675f.png&w=1920&q=75" target="_blank" rel="noreferrer" className={"md:w-2/5"}>
                <Image src={fifthrowGuideLine3} alt="Fifth row guideline 3" />
              </a>
              <a href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpulse_check_edited.ea944e87.png&w=1920&q=75" target="_blank" rel="noreferrer" className={"md:w-2/5"}>
                <Image src={fifthrowGuideLine4} alt="Fifth row guideline 4" />
              </a>
              <p className={"text-xs tracking-tight text-center text-gray-600"}>
                These documents are a summarised version for easier access, for
                more details, please refer to the pdf document named, “Student
                Organisation Handbook” under the Fifth Rows tab.
              </p>
            </div>

          </section>
        )}

        {category === "archives"}

        <section className="mt-6">
          <div className="section-container">
            <div className="grid grid-cols-2 gap-16">
              {resources[category].map(resource => (
                <div className="col-span-2 lg:col-span-1" key={resource.name}>
                  <DownloadCard data={resource} category={category} />
                </div>
              ))}
              {/* <DownloadCard data={data.events[0]} /> */}
            </div>
          </div>
        </section>

        {category === "student-orgs" && (
          <section className="">
            <div className="section-container flex flex-wrap justify-around pt-24">
              <h1 className="text-4xl font-bold">Handing Over (HOTO)</h1>
              <section className="mt-6">
                <div className="section-container">
                  <div className="grid grid-cols-2 gap-16">
                    {fifthrows.hoto.map(resource => (
                      <div className="col-span-2 lg:col-span-1" key={resource.name}>
                        <DownloadCard data={resource} category={category} />
                      </div>
                    ))}
                    {/* <DownloadCard data={data.events[0]} /> */}
                  </div>
                </div>
              </section>
            </div>
            <div className="section-container flex flex-wrap justify-around">
              <h1 className="text-4xl font-bold mt-24">Pulse Check</h1>
              <section className="mt-6">
                <div className="section-container">
                  <div className="grid grid-cols-2 gap-16">
                    {fifthrows.pulseCheck.map(resource => (
                      <div className="col-span-2 lg:col-span-1" key={resource.name}>
                        <DownloadCard data={resource} category={category} />
                      </div>
                    ))}
                    {/* <DownloadCard data={data.events[0]} /> */}
                  </div>
                </div>
              </section>
            </div>
            <div className="section-container flex flex-wrap justify-around">
              <h1 className="text-4xl font-bold mt-24">Application</h1>
              <section className="mt-6">
                <div className="section-container">
                  <div className="grid grid-cols-2 gap-16">
                    {fifthrows.applications.map(resource => (
                      <div className="col-span-2 lg:col-span-1" key={resource.name}>
                        <DownloadCard data={resource} category={category} />
                      </div>
                    ))}
                    {/* <DownloadCard data={data.events[0]} /> */}
                  </div>
                </div>
              </section>
            </div>
          </section>
        )}
      </Layout>
      <Footer />
    </>
  )
}
