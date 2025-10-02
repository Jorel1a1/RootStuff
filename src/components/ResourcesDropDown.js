import React from 'react'
import Link from 'next/link'
import { useAppContext } from '../context/state'

export default function ResourcesDropDown({ titleList }) {
    // hrefList and titleList MUST HAVE THE SAME NUMBER OF ELEMENTS!!!!! 
    // You can't have 5 links leading to somewhere but only 4 headers!!
    
    let linkList = []
    const { setCategory } = useAppContext()

    for (let index = 0; index < titleList.length; index++) {
        linkList.push(<li className="nav-link !m-0" onClick={() => {console.log(titleList[index]);setCategory(titleList[index])}}>
            <Link href={"/resources"} >
                {titleList[index].replace("-", " ")}
            </Link>
        </li>)
    }
    return (
        <div className="absolute -ml-8">
            <div className="bg-transparent w-auto"><br /></div>
            <div
                className="bg-root-red pl-8 pr-10 pb-4 ">
                {linkList}
            </div>
        </div>
    )
}
