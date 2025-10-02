import React, { useLayoutEffect, useEffect, useState } from "react"

function Video(props) {
  const [size, setSize] = useState(0)
  const [videoWidth, setVideoWidth] = useState(0)
  useEffect(() => {
    function updateSize() {
      if (window.innerWidth < 628) {
        setVideoWidth(window.innerWidth * 0.8)
        setSize(((window.innerWidth * 0.75) / 16) * 9)
      } else {
        setVideoWidth(window.innerWidth * 0.4)
        setSize(((window.innerWidth * 0.4) / 16) * 9)
      }
    }
    window.addEventListener("resize", updateSize)
    updateSize()
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  return (
    <div className={"w-full flex justify-center items-center"}>
      <iframe
        className={" "}
        src={"https://www.youtube.com/embed/CVTF8JJuBW4"}
        allow={
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        }
        allowFullScreen={true}
        style={{ height: size, width: videoWidth }}
      ></iframe>
    </div>
  )
}

export default Video
