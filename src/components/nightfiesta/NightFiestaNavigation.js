import React, { useState, useRef, useEffect } from "react"
import { Link } from "react-scroll"

export default function NightFiestaNavigation() {
    const [navState, setNavState] = useState(false)
    return (
    <>
        <button
            className="md:hidden absolute left-1 top-0 text-white cursor-pointer py-3 px-3 "
            onClick={() => setNavState(!navState)}
          >
            {navState ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8h16M4 16h16"
                ></path>
              </svg>
            )}
          </button>
        {navState && (
            <div className="w-5/12">
                <ul className="absolute z-10 top-10 left-0 pl-2 2 pt-4 pb-2 inline-block bg-[#09090c] rounded-2xl text-left">
                    {[
                    ['Event Map', 'event-map'],
                    ['Performance', 'performance'],
                    ['Our Team', 'team'],
                    ['Throwback', 'throwback'],
                    ['Directions', 'direction'],
                    ['Credits', 'credits']
                  ].map(([title, url]) => (
                        // eslint-disable-next-line react/jsx-key
                    <li className='pb-2'>
                        <Link onClick={() => setNavState(!navState)} to={url} smooth={true} className="pl-2 pr-6 py-5 text-white font-semibold font-sans-serif">{title}</Link>
                    </li>
                    ))}
                </ul>
            </div>
        )}
        <nav className="w-full md:space-x-0 lg:space-x-4 md:pb-24 pb-14 lg:mr-8 text-white invisible md:visible md:flex md:justify-end">
          {[
            ['Event Map', 'event-map'],
            ['Performance', 'performance'],
            ['Our Team', 'team'],
            ['Throwback', 'throwback'],
            ['Directions', 'direction'],
            ['Credits', 'credits']
          ].map(([title, url]) => (
              // eslint-disable-next-line react/jsx-key
            <Link to={url} smooth={true} style={{cursor: 'pointer'}} className="rounded-lg md:px-5 mx-0 py-5 text-white font-bold">{title}</Link>
          ))}
        </nav>
        </>
    )
}

