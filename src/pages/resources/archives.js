import React, { useState } from "react"
import Head from 'next/head'
import Image from 'next/image'

import Layout from "../../components/Layout"
import DownloadCard from "../../components/resources/DownloadCard"
import SubNavigation from "../../components/SubNavigation"

import DownloadCardArea from "../../components/resources/DownloadCardArea"
import Footer from "../../components/Footer"


export default function Archives() {
    return (
        <>
                <DownloadCardArea category={"archives"} nomargin={true} />
        </>
    )
}
