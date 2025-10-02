import React, { useEffect } from "react"
import styled ,{ keyframes } from "styled-components"

function Alert({ setDisplay }) {

  var fadeInOut = keyframes`
    0% {opacity: 1; bottom:0px}
    30%, 80% {opacity: 1;bottom: 20px}
    100% {opacity: 0; bottom: 0px}
`;
  const AnimateAlert = styled.div`
    animation:${fadeInOut} 2050ms ease-in-out
  `
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplay(false)
    }, 2000)
    return () => {
      clearTimeout(timer)
    }
  }, [setDisplay])
  return (
    <AnimateAlert
      className={
        `sticky  left-1/2 transform -translate-x-1/2 bg-root-red w-32 h-16 rounded-2xl flex items-center justify-center `
      }

    >
      <p className="text-white text-xl tracking-wider">Copied</p>
    </AnimateAlert>
  )
}

export default Alert
