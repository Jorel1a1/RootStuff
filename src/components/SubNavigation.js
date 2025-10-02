import React, { useState } from "react";
import Image from "next/image";
import arrowDownLogo from "../../public/images/icons/down_arrow.svg";

// Accepts array of navigation items
export default function SubNavigation({ navItems, category, setCategory }) {
  const [clusterBarOpen, setClusterBarOpen] = useState(false);
  return (
    <div id="stuorgnavbar" className="absolute top-[72px] lg:flex lg:justify-center w-full z-[100]">
        <div className="hidden relative lg:flex justify-center overflow-x-hidden items-center bg-black/60 backdrop-blur-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] w-full">
          <ul className="flex group flex-wrap gap-10 py-3">
            {navItems.map((navItem) => {
              let id = navItem.replace(/-/g, "").toLowerCase();
              id = navItem.replace(/ /g, "-").toLowerCase();
              return (
                <>
                  <li
                    className={`py-3 text-white px-6 rounded-lg cursor-pointer ${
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
        <div className="lg:hidden relative flex justify-center items-stretch overflow-x-hidden bg-white z-[100] ">
          <ul className="flex flex-col group flex-wrap w-full">
            <li className="py-4 px-6" onClick={() => setClusterBarOpen(!clusterBarOpen)}><div className="flex justify-between"><p>Clusters</p> <Image src={arrowDownLogo} alt="expand clusters" height={16} width={16}/> </div></li>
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
