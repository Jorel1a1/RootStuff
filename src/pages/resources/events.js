import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";

import Layout from "../../components/Layout";
import DownloadCardArea from "../../components/resources/DownloadCardArea";
import ResourceNavigation from "../../components/ResourceNavigation";

import events from "../../../public/images/resources/events/events_edited.png";
import Footer from "../../components/Footer";

export default function Events({ navItems, category, setCategory }) {
    const [eventExpand, setEventExpand] = useState(null);
    return (
        <>
            <div className="section-container mb-4">
                <a
                    href="/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fevents_edited.3d64e774.png&w=3840&q=75"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Image src={events} alt="Events guideline" />
                </a>
            </div>
            <div className="section-container">
                {/* Starting an event */}
                <div className="grid grid-cols-3">
                    <div className="col-span-3 md:col-span-1 relative">
                        <h2 className="mt-8 shadow-header right-0">Starting an Event</h2>
                        <h2 className="heading capitalize">Got an idea for an event?</h2>
                    </div>
                    <div className="col-span-3 md:col-span-2 pl-12">
                        <ul>
                            <li
                                className={`list ${eventExpand === "ie" && "text-red-900"}`}
                                onClick={() =>
                                    eventExpand === "ie"
                                        ? setEventExpand(null)
                                        : setEventExpand("ie")
                                }
                                key="internal"
                            >
                                <span className="text-lg mr-3">01</span>
                                <span className="text-2xl font-medium">Internal Event</span>
                            </li>
                            {eventExpand === "ie" && (
                                <div className="pl-8 pb-8">
                                    <p>
                                        An internal event is <b>open to SUTD students</b> and{" "}
                                        <b>generates income</b> (i.e. bazaar, ticketing, performance
                                        fee, donation).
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
                                                <b>Office of Student Life</b> and <b>Facilities</b>.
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
                                                Should there be a need to borrow equipment from Student
                                                Government, email{" "}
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
                                className={`list ${eventExpand === "ee" && "text-red-900"}`}
                                onClick={() =>
                                    eventExpand === "ee"
                                        ? setEventExpand(null)
                                        : setEventExpand("ee")
                                }
                                key="external"
                            >
                                <span className="text-lg mr-3">02</span>
                                <span className="text-2xl font-medium">External Event</span>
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
                                className={`list ${eventExpand === "cp" && "text-red-900"}`}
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
            <DownloadCardArea category={"events"} />
        </>
    );
}
