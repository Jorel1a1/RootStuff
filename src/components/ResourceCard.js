import React from "react";
import Image from "next/image";
import Link from "next/link";

// for landing page quick access resource cards
export default function ResourceCard({ icon, title, description, link }) {
  return (
    <>
      <div className="rounded-3xl px-12 py-10 flex-col flex shadow-lg text-center lg:max-w-sm w-full bg-white">
        <Image height={60} width={60} src={icon} alt="resource card logo" />
        <div className="flex justify-center items-center mt-5">
          <h1 className="text-xl 2xl:text-3xl font-bold">{title}</h1>
        </div>
        <div className="mt-3 mb-5 text-sm 2xl:text-base">{description}</div>
        <Link passHref href={link}>
          <button className="button-primary mt-auto">
            <p className="text-base 2xl:text-xl inline pb-0.5 pl-3">
              View More
            </p>
            <svg
              className="inline-block"
              xmlns="http://www.w3.org/2000/svg"
              height="34px"
              viewBox="0 -960 960 960"
              width="34px"
              fill="#e8eaed"
            >
              <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
            </svg>
          </button>
        </Link>
      </div>
    </>
  );
}
