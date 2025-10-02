import '../../styles/globals.css'
import { useState, useEffect } from 'react'
import { AppWrapper } from '../context/state'
import axios from 'axios'
import CookiePolicy from '../components/CookiePolicy'
import "../../node_modules/react-datepicker/dist/react-datepicker.css";

function MyApp({ Component, pageProps }) {

  const [cookieOpen, setCookieOpen] = useState(false)

  useEffect(() => {
    const cookiePolicy = localStorage.getItem('sutd-rootsite-cookie-policy')

    if (!cookiePolicy) {
      setCookieOpen(true)
    }
  }, [])

  axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL

  return (
    <AppWrapper>
      <Component {...pageProps} />
      <CookiePolicy open={cookieOpen} setOpen={setCookieOpen} />
    </AppWrapper>
  )
}

export default MyApp
