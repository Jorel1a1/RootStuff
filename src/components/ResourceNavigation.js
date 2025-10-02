import React, { useState } from "react";
import Image from "next/image";
import arrowDownLogo from "../../public/images/icons/down_arrow.svg";
import { useAppContext } from "../context/state"

export default function ResourceNavigation({ navItems }) {
  const [clusterBarOpen, setClusterBarOpen] = useState(false);
  const { category, setCategory } = useAppContext();
  return (
    <div id="resourcesidebar" className="fixed left-0 md:left-6 lg:left-20 xl:left-48 top-[72px] md:w-56 lg:w-64 w-full md:h-full z-[100]  border-gray-300 border-r-2">
        <div className="hidden relative md:flex h-full w-full justify-start overflow-x-hidden bg-white shadow-sm">
          <ul className="flex flex-col group flex-wrap gap-5 py-3 w-full">
              <li
                className={`w-full text-2xl !bg-white`}
              >
                        <div className="mr-16 mt-10 py-2 mb-3 rounded bg-white cursor-pointer" onClick={() => setCategory("")}>
                            Resources
                        </div>
              </li>
            {navItems.map((navItem) => {
              let id = navItem.replace(/-/g, "").toLowerCase();
              id = navItem.replace(/ /g, "-").toLowerCase();
              return (
                <>
                  <li
                    className={`nav-item py-1 pr-16 rounded-lg cursor-pointer ${
                      category == id ? "active" : ""
                    }`}
                    onClick={() => setCategory(id)}
                    key={navItem}
                  >
                    {navItem}
                  </li>
                </>
              );
            })}
          </ul>
        </div>

        <div className="md:hidden relative flex justify-center items-stretch overflow-x-hidden bg-[#c4c4c4] z-[100]">
          <ul className="flex flex-col group flex-wrap w-full">
            <li className="py-4 px-6" onClick={() => setClusterBarOpen(!clusterBarOpen)}><div className="flex justify-between"><p>Resources</p> <Image src={arrowDownLogo} alt="expand clusters" height={16} width={16}/> </div></li>
            {clusterBarOpen == true ? (
              navItems.map((navItem) => {
                let id = navItem.replace(/-/g, "").toLowerCase();
                id = navItem.replace(/ /g, "-").toLowerCase();
                return (
                  <li
                    className={`w-full py-3 px-6 cursor-pointer ${
                      category == id ? "active" : ""
                    }`}
                    onClick={() => {
                      setCategory(id);
                      setClusterBarOpen(false);
                    }}
                    key={navItem}
                  >
                    {navItem}
                  </li>
                );
              })
            ) : (
              <></>
            )}
          </ul>
        </div>
    </div>
  );
}
