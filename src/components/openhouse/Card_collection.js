import React, { useState, useEffect } from "react"
import StuOrgCard from "./Card"
import ClusterHeader from "./Cluster_header"


function CardCollection({ art, sport, community, culture, maker, govt, initCluster }) {

  const [render, setRender] = useState(art)
  const [clusterName, setClusterName] = useState()


  const change = cat => {
    if (cat == "art") {
      setRender(art)
      setClusterName("Arts")
    } else if (cat == "sport") {
      setRender(sport)
      setClusterName("Sports")
    } else if (cat == "community") {
      setRender(community)
      setClusterName("Community")
    } else if (cat == "maker") {
      setRender(maker)
      setClusterName("Makers")
    } else if (cat == "govt") {
      setRender(govt)
      setClusterName("Student Govt")
    } else {
      setRender(culture)
      setClusterName("Culture")
    }
  }

  useEffect(() => {
    change(initCluster)
  }, [initCluster, change])

  return (
    <div id="_">
      <h2 className="openhouse-h2 text-center uppercase italic sm:text-xl text-sm mt-12">
        Check out our fifth row clusters:
      </h2>
      <div
        className={
          "relative flex text-xl w-full my-4 md:my-8 justify-center md:text-4xl font-poppins font-bold "
        }

      >
        <nav className={"w-full p-1"}>
          <ol className={"flex flex-col sm:flex-row justify-center"}>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0 inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-yellow-500 focus:outline-none"
              onClick={() => change("art")}
            >
              ARTS
            </button>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0  inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-oh-pink focus:outline-none"
              onClick={() => change("sport")}
            >
              SPORTS
            </button>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0 inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-oh-green focus:outline-none"
              onClick={() => change("community")}
            >
              COMMUNITY
            </button>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0 inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-oh-blue focus:outline-none"
              onClick={() => change("culture")}
            >
              CULTURE
            </button>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0 inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-oh-purple focus:outline-none"

              onClick={() => change("maker")}
            >
              MAKERS
            </button>
            <button
              className="md:mx-4 mx-1 my-1 md:my-0 inline-block cursor-pointer md:text-xl text-sm items-center openhouse-btn bg-student-govt focus:outline-none"

              onClick={() => change("govt")}
            >
              STUDENT GOVT
            </button>
          </ol>
        </nav>
      </div>

      {/* list of fifth rows */}
      <ClusterHeader clusterName={clusterName} />
      <div className={"w-full flex justify-center "}>

        <div className={"w-full flex-wrap justify-evenly flex max-w-screen-xl"}>
          {render.map((item, index) => (
            <StuOrgCard key={index} detail={item} clusterName={clusterName} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default CardCollection
