import React, { useState } from "react";
import Layout from "../components/Layout";
import Footer from "../components/Footer";
import rootLogo from "../../public/images/logo/root_logo.jpg";
import sacLogo from "../../public/images/logo/sac_logo.jpg";
import eventsLogo from "../../public/images/13thROOT/events.jpg" 
import financeLogo from "../../public/images/13thROOT/finance.jpg" 
import mnmLogo from "../../public/images/13thROOT/mnm.jpg"
import oriLogo from "../../public/images/13thROOT/orientation.jpg"
import rootechLogo from "../../public/images/13thROOT/rootech.jpg"
import srLogo from "../../public/images/13thROOT/sr.jpg"

import hadi_priyatna_arief from "../../public/images/13thROOT/individual/hadi_priyatna_arief.jpg"
import li_luyuan from "../../public/images/13thROOT/individual/li_luyuan.jpg"
import reina_tay_si_ru from "../../public/images/13thROOT/individual/reina_tay_si_ru.jpg"
import tan_jing_yee from "../../public/images/13thROOT/individual/tan_jing_yee.jpg"
import valerie_chua_yu_jia from "../../public/images/13thROOT/individual/valerie_chua_yu_jia.jpg"
import loh_shao_cong from "../../public/images/13thROOT/individual/loh_shao_cong.jpg"
import ng_qun_yu from "../../public/images/13thROOT/individual/ng_qun_yu.jpg"
import duana_goh_rui_en from "../../public/images/13thROOT/individual/duana_goh_rui_en.jpg"
import au_xuan_yu_rachel from "../../public/images/13thROOT/individual/au_xuan_yu_rachel.jpg"

import keith from "../../public/images/13thROOT/individual/sac/asd_keith.jpg" // ASD Junior
import tzai_yun from "../../public/images/13thROOT/individual/sac/asd_tzai_yun.jpg" // ASD Senior
import jatlyson from "../../public/images/13thROOT/individual/sac/dai_jatlyson.jpg" // DAI Junior
import bryan from "../../public/images/13thROOT/individual/sac/dai_bryan.jpg" // DAI Senior
import nedia from "../../public/images/13thROOT/individual/sac/epd_nedia.jpg" // EPD Junior
import jean from "../../public/images/13thROOT/individual/sac/epd_jean.png" // EPD Senior
import nicholas from "../../public/images/13thROOT/individual/sac/esd_nicholas.png" // ESD Junior
import nathan from "../../public/images/13thROOT/individual/sac/esd_nathan.jpg" // ESD Senior
import celine from "../../public/images/13thROOT/individual/sac/csd_celine.png" // CSD Junior
import muthu from "../../public/images/13thROOT/individual/sac/csd_muthu.png" // CSD Senior
import aryan from "../../public/images/13thROOT/individual/sac/arts_aryan.jpg" // Arts
import daniel from "../../public/images/13thROOT/individual/sac/arts_daniel.png" // Arts
import sahana from "../../public/images/13thROOT/individual/sac/comm_sahana.jpg" // Community
import kaviya from "../../public/images/13thROOT/individual/sac/culture_kaviya.jpg" // Culture
import somesh from "../../public/images/13thROOT/individual/sac/makers_somesh.png" // Makers
import jesco from "../../public/images/13thROOT/individual/sac/housing_jesco.jpg" // Housing
import magenta from "../../public/images/13thROOT/individual/sac/housing_magenta.jpg" // Housing
import andrew from "../../public/images/13thROOT/individual/sac/freshmore_andrew.jpeg" // Freshmore
import joey from "../../public/images/13thROOT/individual/sac/sports_joey.jpg" // Sports
import ainsley from "../../public/images/13thROOT/individual/sac/sports_ainsley.jpg" // Sports

import AboutCard from "../components/AboutCard";
import AboutIndividualFrame from "../components/AboutIndividualFrame";

export default function About() {
  const [currentTab, setCurrentTab] = useState('root')

  return (
    <>
      <Layout>
        <section className="h-screen bg-hero-group bg-cover bg-center rootfamilybanner">
          {/* overlay for darkening bg (if you want to change banner height please change the value in the rootfamilybanner class) */}
          <div className="bg-black opacity-75 absolute w-full rootfamilybanner"></div>
          {/* 72 px = combined height of the 40px navbar + 16px * 2 margins  */}
          <div className="h-full flex justify-center items-center pt-16 w-full my-0 flex-col ">
            <div className="flex"></div>
            <div className="flex flex-col justify-center px-10">
              <h1 className="text-center text-white header relative font-bold">
                About Us
              </h1>
              <h1 className="mt-12 text-center max-w-3xl text-white text-2xl relative">
                The SUTD Student Government, also known as ROOT, is the official
                undergraduate governing body at Singapore University of
                Technology and Design.
              </h1>
            </div>
          </div>
        </section>
        <section className="secondary-bg">
          <div className="section-container">
            <div className="py-10 flex justify-evenly !items-stretch gap-10 2xl:gap-20 flex-col xl:flex-row">
              <AboutCard
                icon={rootLogo}
                title={"Student Government"}
                description={
                  "As the bridge between school offices and the student body, ROOT aims to represent the student voice and bring transparency to the school’s policy decisions. By organising student engagement and dialogue sessions, we provide open channels for effective communication between students, staff and faculty."
                }
              />

              <AboutCard
                icon={sacLogo}
                title={"Student's Association Council"}
                description={
                  `The Student Association Council represents the collective interest of their constituent bodies, council representatives and also organise welfare or bonding events, promote interactions between students and provide opportunities for these students to thrive in their respective areas.`
                }
              />
            </div>
          </div>
        </section>
        <section id="aboutIndividuals" className="bg-root-red section-container">
            <div className="text-white text-center header pb-12">
                CABINET
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 items-center">
                <AboutIndividualFrame picture={hadi_priyatna_arief} name={"Hadi Priyatna Arief"} position={"Vice President (Communications)"}/>
                <AboutIndividualFrame picture={li_luyuan} name={"Li Luyuan"} position={"President"}/>
                <AboutIndividualFrame picture={reina_tay_si_ru} name={"Reina Tay Si Ru"} position={"Vice President (Operations)"}/>
            </div>
                <div className="mt-32 mb-20 w-full h-[2px]" id="divider"></div>
                <div className="flex sm:flex-row flex-col justify-center sm:gap-32 gap-10 text-white pb-28 sm:text-center header " id="aboutTabs">
                <div className={currentTab=="root"?("cursor-pointer w-fit active"):("cursor-pointer w-fit")} onClick={()=>setCurrentTab("root")}>
                            13th REXCO
                </div>

                <div className={currentTab=="sac"?("cursor-pointer active w-fit"):("cursor-pointer w-fit")}  onClick={()=>setCurrentTab("sac")}>
                            9th SAC
                </div>

                </div>

            <div className={currentTab == 'root'?(""):("hidden")}>
                <div className="grid-cols-1 sm:grid-cols-3 grid gap-10">
                    <AboutIndividualFrame picture={valerie_chua_yu_jia} name={"Valerie Chua Yu Jia"} position={"Secretary (Events)"}/>
                    <AboutIndividualFrame picture={au_xuan_yu_rachel} name={"Au Xuan Yu, Rachel"} position={"Secretary (Finance)"}/>
                    <AboutIndividualFrame picture={duana_goh_rui_en} name={"Duana Goh Rui En"} position={"Secretary (Media & Marketing)"}/>
                    <AboutIndividualFrame picture={ng_qun_yu} name={"Ng Qun Yu"} position={"Secretary (Orientation)"}/>
                    <AboutIndividualFrame picture={tan_jing_yee} name={"Tan Jing Yee"} position={"Secretary (ROOTech)"}/>
                    <AboutIndividualFrame picture={loh_shao_cong} name={"Loh Shao Cong"} position={"Secretary (Student Relations)"}/>
                </div>
            </div>

            <div className={currentTab == 'sac'?(""):("hidden")}>
                <div className="grid-cols-1 sm:grid-cols-3 grid gap-10">
                    <AboutIndividualFrame picture={keith} name={"Keith Law Ger Kang"} position={"ASD Rep (Junior)"}/>
                    <AboutIndividualFrame picture={tzai_yun} name={"Cheng Tzai Yun"} position={"ASD Rep (Senior)"}/>
                    <AboutIndividualFrame picture={celine} name={"Celine Natalie Wongso Lesmono"} position={"CSD Rep (Junior)"}/>
                    <AboutIndividualFrame picture={muthu} name={"Muthu Ramaswamy"} position={"CSD Rep (Senior)"}/>
                    <AboutIndividualFrame picture={jatlyson} name={"Ang Yong Yi, Jatlyson"} position={"DAI Rep (Junior)"}/>
                    <AboutIndividualFrame picture={bryan} name={"Bryan Tan Wei An"} position={"DAI Rep (Senior)"}/>
                    <AboutIndividualFrame picture={nedia} name={"Nedia Tan Hui Shan"} position={"EPD Rep (Junior)"}/>
                    <AboutIndividualFrame picture={jean} name={"Jean Soh Chee Teck"} position={"EPD Rep (Senior)"}/>
                    <AboutIndividualFrame picture={nicholas} name={"Nicholas Peck Jun Le"} position={"ESD Rep (Junior)"}/>
                    <AboutIndividualFrame picture={nathan} name={"Nathan Ansel"} position={"ESD Rep (Senior)"}/>
                    <AboutIndividualFrame picture={aryan} name={"Aryan Mahesh"} position={"Arts Cluster Rep"}/>
                    <AboutIndividualFrame picture={daniel} name={"Lim Jee Myang Daniel"} position={"Arts Cluster Rep"}/>
                    <AboutIndividualFrame picture={sahana} name={"Sahana Sridhar Desai"} position={"Community Cluster Rep"}/>
                    <AboutIndividualFrame picture={kaviya} name={"Kaviya Babu"} position={"Culture Cluster Rep"}/>
                    <AboutIndividualFrame picture={somesh} name={"Somesh Agrawal"} position={"Makers Cluster Rep"}/>
                    <AboutIndividualFrame picture={joey} name={"Goh Yun Xi, Joey"} position={"Sports Cluster Rep"}/>
                    <AboutIndividualFrame picture={ainsley} name={"Woo Jon Hou Ainsley"} position={"Sports Cluster Rep"}/>
                    <AboutIndividualFrame picture={andrew} name={"Leng Chi Yeong, Andrew"} position={"Freshmore Rep"}/>
                    <AboutIndividualFrame picture={jesco} name={"Jesco Tan Jiong Rui"} position={"Housing Rep"}/>
                    <AboutIndividualFrame picture={magenta} name={"Ong Shi Hui, Magenta"} position={"Housing Rep"}/>
                </div>
            </div>

        </section>
        <div className="section-container bg-root-red ">
          <p className="text-white header text-center">Our Constituents</p>
        </div>
        <section className="section-container secondary-bg">
          <div className="grid-cols-1 xl:grid-cols-2 grid gap-10 2xl:gap-20 py-10">
            <AboutCard
              icon={eventsLogo}
              title={"Events & Welfare"}
              description={
                "The Events & Welfare department enhances student life by organizing festive celebrations, welfare initiatives, and major events (Freshnomore). The department members often lead large-scale university events, working closely with various university offices to create a vibrant and supportive campus community."
              }
            />
            <AboutCard
              icon={financeLogo}
              title={"Finance"}
              description={
                "The Finance department is the powerhouse behind ROOT's budget and expense management! We don’t just handle the numbers – we drive the success of merch sales, locker bookings, and more. The revenue we generate enables us to plan even bigger and better events for the student body."
              }
            />
            <AboutCard
              icon={mnmLogo}
              title={"Media & Marketing"}
              description={
                "The Media and Marketing department is the creative powerhouse behind ROOT's publicity and communications, responsible for designing multimedia content that capture the essence of SUTD culture and deliver key updates, and handle creative media requests from student organizations."
              }
            />
            <AboutCard
              icon={oriLogo}
              title={"Orientation"}
              description={
                "The Orientation department consisting of creative media, welfare, logs, programmes and other departments plans orientation for the incoming students. Orientation strives to build an exciting and welcoming environment, providing freshies with a wonderful start to their SUTD lives."
              }
            />
            <AboutCard
              icon={rootechLogo}
              title={"ROOTech"}
              description={
                "The ROOTech department manages the technical aspects of ROOT including websites (like this one), digital forms and more (It can be your self-initiated project). So join us to improve and challenge your coding skills while developing impactful software applications for the school!!!"
              }
            />
            <AboutCard
              icon={srLogo}
              title={"Student Relations"}
              description={
                "The Student Relations department is dedicated to fostering a thriving campus community. Serving as a vital connection between SUTDents and staff, they work together to improve overall student life. There are three sub-departments - Engagement Taskforce, Student Organisation Management and IComm."
              }
            />
          </div>
        </section>
      </Layout>
      <Footer />
    </>
  );
}
