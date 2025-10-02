import React, { useState } from "react"
import Head from 'next/head'
import Image from 'next/image'

import Layout from "../../components/Layout"
import financeGuideline from "../../../public/images/resources/finance/Finance_Briefing_Summary_09Apr2021-1.png"
import financeGuideline2 from "../../../public/images/resources/finance/Finance_Briefing_Summary_09Apr2021-2.png"
import DownloadCardArea from "../../components/resources/DownloadCardArea"
import Footer from "../../components/Footer"


export default function Finance() {
    return (
        <>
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
                <DownloadCardArea category={"finance"} />
        </>
    )
}
