import React, { useState } from "react";
import Head from "next/head";
import { useAppContext } from "../context/state";
import Layout from "../components/Layout";

import Finance from "./resources/finance";
import Events from "./resources/events";
import FifthRow from "./resources/student-orgs";
import Archives from "./resources/archives";
import Guidelines from "./resources/guidelines";
import ItHelp from "./resources/it-help";
import Landing from "./resources/landing";

import Footer from "../components/Footer";
import ResourceNavigation from "../components/ResourceNavigation";
import OldNavigation from "../components/OldNavigation";

const navItems = [
    "Events",
    "Finance",
    "Student Orgs",
    "Guidelines",
    "IT Help",
    "Archives",
];


export default function Resources() {
    const {category, setCategory} = useAppContext()

    const renderPages = () => {
        switch(category){
            case "it-help":
                return (<ItHelp/>)
            case "events":
                return <Events/>
            case "finance":
                return <Finance/>
            case "student-orgs":
                return <FifthRow/>
            case "guidelines":
                return <Guidelines/>
            case "archives":
                return <Archives/>
            default:
                setCategory("Resources")
                return <Landing/>
        }
    }
    return (
        <>
            <Head>
                <meta charSet="utf-8" />
                <title>ROOT | Resources</title>
                <link rel="canonical" href="https://root.sutd.edu.sg/resources" />
            </Head>
            <Layout>
                <section>
                    <div className="md:ml-96 relative first-section-container">
                        <h2 className="gray-heading mt-20 md:mt-0">Student Life</h2>
                        <h1 className="page-title">{category.replace("-", " ")}</h1>
                        <OldNavigation
                            navItems={navItems}
                            category={category}
                            setCategory={setCategory}
                        />
                    </div>
                </section>
                <div className="md:ml-96">
                    {renderPages()}
                </div>
            </Layout>
            <Footer />
        </>
    );
}
