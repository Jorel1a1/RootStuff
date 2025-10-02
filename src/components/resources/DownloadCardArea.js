import React from 'react'

import resources from "../../content/resources.json"
import DownloadCard from "../../components/resources/DownloadCard"

export default function DownloadCardArea({category, header, nomargin}) {
    return (
        <>
        <section className={nomargin == true? ("") : ("mt-28")}>
            <div className="section-container">
                {header? (<h1 className="text-center text-4xl font-bold">{header}</h1>):(<></>)}
                <div className="mt-6 grid grid-cols-2 gap-16">
                    {resources[category].map(resource => (
                        <div className="col-span-2 lg:col-span-1" key={resource.name}>
                            <DownloadCard data={resource} category={category} />
                        </div>
                    ))}
                    {/* <DownloadCard data={data.events[0]} /> */}
                </div>
            </div>
        </section>
        
    </>
    )
}



