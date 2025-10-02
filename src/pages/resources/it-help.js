import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";

import Layout from "../../components/Layout";
import DownloadCard from "../../components/resources/DownloadCard";
import SubNavigation from "../../components/SubNavigation";

import DownloadCardArea from "../../components/resources/DownloadCardArea";
import Footer from "../../components/Footer";

export default function ITHelp() {
    return (
        <>
            <div className="section-container relative xl:px-32 2xl:px-64">
                <img
                    src={
                        "https://storage.googleapis.com/rootsite/forms/it%20help/EASE%20Infographics%20(1).png"
                    }
                />
            </div>

            <DownloadCardArea category={"it-help"} />
        </>
    );
}
