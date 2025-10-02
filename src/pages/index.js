import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { Carousel } from "antd";

import Navigation from "../components/Navigation";
import rootLogo from "../../public/images/logo/root_logo.svg";
import resourceLogo from "../../public/images/icons/resources.svg";
import stuorgLogo from "../../public/images/icons/stuorgs.svg";
import servicesLogo from "../../public/images/icons/services.svg";
import rootLogoWhite from "../../public/images/logo/root_logo_white.svg";

// Carousel pictures
import freshmoredinner from "../../public/images/eventcarousel/freshmoredinner.jpg";
import nf from "../../public/images/eventcarousel/nightfiesta.jpg";
import ori from "../../public/images/eventcarousel/ori.jpg";
import ori2 from "../../public/images/eventcarousel/ori2.jpg";
import sos from "../../public/images/eventcarousel/stuorgshowcase.jpg";
import sos2 from "../../public/images/eventcarousel/stuorgshowcase2.jpg";

import Footer from "../components/Footer";
import ResourceCard from "../components/ResourceCard";

export default function Home() {
  return (
    <>
      <Head>
        <title>ROOT | Student Government</title>
        <meta charSet="utf-8" />
        <meta property="og:title" content="SUTD Root Website" />
        <meta
          property="og:description"
          content="Unwavering Accountable Collaborative"
        />
        <meta property="og:image" content={rootLogo} />

        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://root.sutd.edu.sg/" />
      </Head>
      <Navigation />
      <section className="h-screen bg-hero-group bg-cover bg-center rootfamilybanner">
        {/* overlay for darkening bg (if you want to change banner height please change the value in the rootfamilybanner class) */}
        <div className="bg-black opacity-75 absolute w-full rootfamilybanner"></div>
        {/* 72 px = combined height of the 40px navbar + 16px * 2 margins  */}
        <div className="h-full flex justify-center items-center pt-16 w-full my-0 flex-col ">
          <div className="flex">
            <img
              src={rootLogoWhite.src}
              className="2xl:h-[130px] h-[100px] relative"
              alt="root logo"
            />
          </div>
          <div className="flex flex-col justify-center px-10">
            <h1 className="mt-10 text-center text-white subheader relative">
              We are your student government. <br />
              We are ROOT. Ready to serve.
            </h1>
          </div>
        </div>
      </section>

      {/* section for cards  */}
      <section>
        <div
          id="resources-bg"
          className="section-container flex lg:flex-row flex-col gap-16 xl:gap-20 2xl:gap-50 justify-between"
        >
          <ResourceCard
            title={"Resources"}
            description={
              "Your one stop hub for event guidelines, student organisation and Finance documents"
            }
            icon={resourceLogo}
            link={"/resources"}
          />
          <ResourceCard
            title={"Student Organisations"}
            description={
              "Find out more about our student-led Sports, Makers, Arts, Community and Culture clusters and clubs"
            }
            icon={stuorgLogo}
            link={"/student-life/stu-org-directory"}
          />
          <ResourceCard
            title={"Services"}
            description={
              "Quick links to important channels such as SUTD Family chat, the SUTD locker booking system and other school related portals"
            }
            icon={servicesLogo}
            link={"/locker-booking"}
          />
        </div>
      </section>

      {/* section for events and promos*/}
        <div className="section-container bg-root-red">
          <p className="text-white header text-center">Event Highlights</p>
        </div>

      <section className="section-container">
        <Carousel arrows dotPosition="bottom" infinite={true} autoplay style={{marginLeft:"100px", marginRight:"100px"}}>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={ori} alt={"nf"} layout="fill" objectFit="cover" />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Orientation 2024!</p>
          </div>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={ori2} alt={"nf"} layout="fill" objectFit="cover"  />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Briefing for Orientation</p>
          </div>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={nf} alt={"nf"} layout="fill" objectFit="cover" />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Night Fiesta 2024 Commitee</p>
          </div>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={freshmoredinner} alt={"nf"} layout="fill" objectFit="cover"  />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Post-inaugration freshmore dinner!</p>
          </div>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={sos} alt={"nf"} layout="fill" objectFit="cover" />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Student Organisation Showcase 2024!!</p>
          </div>
          <div className="h-[400px] lg:h-[600px] relative">
                        <Image src={sos2} alt={"nf"} layout="fill" objectFit="cover" />
                        <p className="z-999 absolute bottom-0 left-0 w-full italic px-4 py-4 bg-black/60 text-white ">Student Organisation Showcase 2024 Commitee!</p>
          </div>
        </Carousel>
        <div className="flex justify-center mt-10">
        <Link href={"/about"}>
          <button className="button-primary" href="/about">
            <p className="text-xl px-10">Get to know us</p>
          </button>
        </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
