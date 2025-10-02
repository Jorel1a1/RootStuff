import React, { useState } from "react";
import Head from "next/head";

import Layout from "../../components/Layout";
// import fb from "../../assets/images/icons/social/facebook.svg"
// import ig from "../../assets/images/icons/social/instagram.svg"
// import yt from "../../assets/images/icons/social/youtube.svg"
// import li from "../../assets/images/icons/social/linkedin.svg"
// import tw from "../../assets/images/icons/social/twitter.svg"

// import tl from "../../assets/images/icons/social/telegram.svg"
// import wb from "../../assets/images/icons/social/website.svg"
import SubNavigation from "../../components/SubNavigation";
import Footer from "../../components/Footer";
import arts from "../../content/details/art.json";
import sports from "../../content/details/sports.json";
import communities from "../../content/details/community.json";
import makers from "../../content/details/maker.json";
import cultures from "../../content/details/culture.json";
import govts from "../../content/details/govt.json";
import StuOrgCard from "../../components/openhouse/Card";
import ClusterBanner from "../../components/ClusterBanner";
const navItems = [
  "Arts",
  "Community",
  "Culture",
  "Makers",
  "Sports",
  "Student Groups",
];

export default function FifthRowDirectory() {
  const [category, setCategory] = useState("arts");

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <title>ROOT | Student Org Directory</title>
        <link
          rel="canonical"
          href="https://root.sutd.edu.sg/stu-org-directory"
        />
      </Head>
      <Layout>
        <SubNavigation
          navItems={navItems}
          category={category}
          setCategory={setCategory}
        />
        {/*
        <section>
          <div className="first-section-container relative">
            <h2 className="gray-heading">Student Life</h2>
            <h1 className="page-title">Fifth Row Directory</h1>
          </div>
        </section>
        */}
                
        <section >
            <ClusterBanner category={category}/>
          <div id="stuorgs" className="section-container flex justify-center">
            <div
              className={"w-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-y-16 gap-x-16 justify-evenly"}
            >
              {category === "arts"
                ? arts.map((item, index) => {
                    return (
                      <StuOrgCard key={index} detail={item} clusterName={category} />
                    );
                  })
                : category === "community"
                  ? communities.map((item, index) => {
                      return (
                        <StuOrgCard
                          key={index}
                          detail={item}
                          clusterName={category}
                        />
                      );
                    })
                  : category === "sports"
                    ? sports.map((item, index) => {
                        return (
                          <StuOrgCard
                            key={index}
                            detail={item}
                            clusterName={category}
                          />
                        );
                      })
                    : category === "culture"
                      ? cultures.map((item, index) => {
                          return (
                            <StuOrgCard
                              key={index}
                              detail={item}
                              clusterName={category}
                            />
                          );
                        })
                      : category === "makers"
                        ? makers.map((item, index) => {
                            return (
                              <StuOrgCard
                                key={index}
                                detail={item}
                                clusterName={category}
                              />
                            );
                          })
                        : govts.map((item, index) => {
                            return (
                              <StuOrgCard
                                key={index}
                                detail={item}
                                clusterName={category}
                              />
                            );
                          })}
            </div>

            {/* <div className="grid grid-cols-2 gap-8 md:grid-flow-row">
              {fifthRows
                .filter(fifthRow => fifthRow.cluster.toLowerCase() === category)
                .map(fifthRow => {
                  const isExpanded = fifthRow.id === expand
                  return (
                    <div
                      key={fifthRow.id}
                      className={`col-span-2 md:col-span-1 px-4 py-6 border-2 border-root-red cursor-pointer shadow-sm
												${isExpanded ? "md:col-span-2" : "md:col-span-1"}`}
                      onClick={() =>
                        isExpanded ? setExpand(null) : setExpand(fifthRow.id)
                      }
                    >
                      <h2 className="h2-title">{fifthRow.name}</h2>
                      {isExpanded && (
                        <>
                          <p className="mt-2">
                            {fifthRow.desc !== "NIL" && fifthRow.desc}
                          </p>
                          <div className="grid grid-cols-2">
                            <div className="col-span-2 md:col-span-1">
                              <div className="flex mt-6">
                                <svg
                                  className="w-6 h-6"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                  ></path>
                                </svg>
                                <p className="ml-2">
                                  <span className="font-semibold">
                                    {fifthRow.contact_person}
                                  </span>
                                  <br />
                                  <span className="text-gray-600 text-sm tracking-wide uppercase">
                                    {fifthRow.contact_role !== "No Role" &&
                                      fifthRow.contact_role}
                                  </span>
                                </p>
                              </div>
                              <div className="flex mt-3">
                                <svg
                                  className="w-6 h-6"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                  ></path>
                                </svg>
                                <p className="ml-2">
                                  {fifthRow.contact_email.toLowerCase()}
                                </p>
                              </div>
                            </div>
                            <div className="col-span-2 md:col-span-1 flex md:justify-end items-end mt-6">
                             
                              {fifthRow.social.split(",").map(platform => {
                                const app = platform.split("|")
                                const appName = app[0]

                                if (appName === "Instagram")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={ig}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )
                                else if (appName === "Facebook")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={fb}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )
                                else if (appName === "Youtube")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={yt}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )
                                else if (appName === "LinkedIn")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={li}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )
                                else if (appName === "Twitter")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={tw}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )
                                else if (appName === "Telegram")
                                  return (
                                    <a href={app[1]} className="mr-3">
                                      <img
                                        src={tl}
                                        alt={app[1]}
                                        className="w-6 h-6"
                                      />
                                    </a>
                                  )

                                return
                              })}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
            </div> */}
          </div>
        </section>
      </Layout>
      <Footer />
    </>
  );
}
