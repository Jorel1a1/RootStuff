import React from "react"
// import Footer from "./Footer"
import Navigation from "./Navigation"

export default function Layout({ children }) {
  return (
    <div className="flex flex-col">
      <Navigation />
      <main className="w-full h-full">{children}</main>
      {/* <Footer /> */}
    </div>
  )
}
