 import React from "react"

 // Accepts array of navigation items
 export default function OldNavigation({ navItems, category, setCategory }) {
   return (
     <>
       <h2 className="shadow-header-lg break-all -z-1">
         {category.replace(/-/g, "")}
       </h2>
       <div className="relative mt-10 overflow-x-hidden h-20">
         <ul className="flex flex-row text-lg group flex-wrap">
           {navItems.map(navItem => {
             let id = navItem.replace(/-/g, "").toLowerCase()
             id = navItem.replace(/ /g, "-").toLowerCase()
             return (
               <>
                 <li
                   className={`cursor-pointer ${
                     category === { id } && "active-root-red"
                   }`}
                   onClick={() => setCategory(id)}
                   key={navItem}
                 >
                   {navItem}
                 </li>
                 {navItems[navItems.length - 1] !== navItem && (
                   <span key={`${navItem}-span`} className="mx-3">/</span>
                 )}
               </>
             )
           })}
         </ul>
       </div>
     </>
   )
 }
