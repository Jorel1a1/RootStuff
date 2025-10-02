import React from "react"
import Image from 'next/image'

import DownloadCardArea from "../../components/resources/DownloadCardArea"
import fifthrowGuideLine1 from "../../../public/images/resources/fifthrow/Club_progression_edited.png"
import fifthrowGuideLine2 from "../../../public/images/resources/fifthrow/email_etiquette.png"
import fifthrowGuideLine3 from "../../../public/images/resources/fifthrow/important_contacts_edited.png"
import fifthrowGuideLine4 from "../../../public/images/resources/fifthrow/pulse_check_edited.png"


export default function FifthRow() {
    return (
        <>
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

                <DownloadCardArea category={"student-orgs"} />
                <DownloadCardArea category={"hoto"} header={"Handing Over (HOTO)"}/>
                <DownloadCardArea category={"pulseCheck"} header={"Pulse Check"}/>
                <DownloadCardArea category={"applications"} header={"Application"}/>
        </>
    )
}
