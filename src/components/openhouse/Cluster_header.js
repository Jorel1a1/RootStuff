import React, { useState } from "react"

function ClusterHeader({ detail, clusterName }) {
  if (clusterName == "Arts") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-yellow-500 uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>


      </>
    )
  } else if (clusterName == "Sports") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-oh-pink uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>

      </>
    )
  } else if (clusterName == "Community") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-oh-green uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>

      </>
    )
  } else if (clusterName == "Makers") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-oh-purple uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>

      </>
    )
  } else if (clusterName == "Culture") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-oh-blue uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>

      </>
    )
  } else if (clusterName == "Student Govt") {
    return (
      <>
        <h2 className="openhousefifthrow-name text-center text-student-govt uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>

      </>
    )
  } else
    return (
      <>
        <h2 className="openhousefifthrow-name text-center uppercase text-2xl sm:text-5xl py-4">
          {clusterName}
        </h2>
        <h2 className="openhouse-h2 text-center italic sm:text-xl text-sm mt-8">
          Is it 5th rows or fifth rows? (^:
        </h2>
      </>
    )
}

export default ClusterHeader
