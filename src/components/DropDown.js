import React from 'react'
import Link from 'next/link'

export default function DropDown({ hrefList, titleList }) {
    // hrefList and titleList MUST HAVE THE SAME NUMBER OF ELEMENTS!!!!! 
    // You can't have 5 links leading to somewhere but only 4 headers!!
    let linkList = []

    for (const [index, element] of hrefList.entries()) {
        linkList.push(<li className="nav-link !m-0">
            <Link href={element}>
                {titleList[index]}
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
