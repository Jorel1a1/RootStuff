import { useState, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAppContext } from '../context/state'
import { useForm } from 'react-hook-form'
import axios from '../axiosConfig'

import Alert from '@mui/material/Alert'

export default function Login() {

  const { user, setToken } = useAppContext()
  const router = useRouter()

  const { register, formState: { errors, isSubmitting }, handleSubmit } = useForm()

  const [email, setEmail] = useState("")

  const [verificationKey, setVerificationKey] = useState("")
  const [otp, setOtp] = useState("")

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) { router.push('/locker-booking') }
  }, [user, router])

  const onLoginSubmit = async (data) => {
    setError("")
    const { email, password } = data
    try {
      const result = await axios({
        method: 'post',
        url: '/api/user/login',
        data: { email, password }
      })

      const { Status, Details } = result.data

      if (Status === 'Success') {
        setVerificationKey(Details)
        setEmail(email)
      }
    } catch (error) {
      const errMsg = error.response.data
      if (errMsg === "user doesn't exist") setError("Invalid credentials")
      else if (errMsg === "Invalid password") setError("Invalid credentials")
    }
  }

  const handleOtpSubmit = async () => {
    setIsLoading(true)
    setError("")

    try {
      if (!otp) setError('Please enter your OTP')
      else if (isNaN(parseInt(otp))) setError('Please enter a valid OTP')
      else {
        const result = await axios({
          method: 'post',
          url: '/api/user/verify/otp',
          data: {
            verification_key: verificationKey,
            otp: parseInt(otp),
            check: email
          },
          withCredentials: true
        })

        const { Status } = result.data

        if (Status === 'Success') {
          if (result.data.Token) {
            setToken(result.data.Token)
            // const { Token } = result.data
            // localStorage.setItem("sutd-rootsite-auth-token", Token)
            // const user = jwt(Token)
            //
            // axios.defaults.headers.common['auth-token'] = Token
            //
            // const res = await axios({
            //   method: 'get',
            //   url: `/api/user/${user._id}`
            // })
            //
            // setUser(res.data.user)
            router.back()
          }
        }
      }
    } catch (error) {
      const { Status, Details } = error.response.data
        
      if (Status === 'Failure') {
        if (Details === 'OTP NOT Matched') setError("OTP does not match")
        else if (Details === 'OTP Expired') setError("OTP has expired")
        else if (Details === 'OTP Already Used') setError("OTP has already been used")
        else {
          setError("Bad Request!")
        }
      }
    }

    setIsLoading(false)
  }

  return (
    <>
      <Head>
        <title>ROOT | Student Government</title>
        <meta charSet='utf-8' />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://root.sutd.edu.sg/" />
      </Head>
      <main className='flex justify-center h-screen bg-root-red'>
        <div className='flex flex-col border bg-white shadow-md rounded-lg p-16 my-auto w-96'>
          <Image src="/images/logo/root_logo.svg" alt='root logo' width={100} height={100}/>
          {(verificationKey === "") ? 
            <div className='flex flex-col'>
              <h1 className='mx-auto m-4 mt-6'>Login to ROOT Site</h1>
              {error && <Alert severity='error' className='mb-2'>{error}</Alert>}
              <form onSubmit={handleSubmit(onLoginSubmit)} className="flex flex-col" id="login-form">
                <label>Email:</label>
                <input
                  {...register("email", {
                    required: "Email is required",
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.email && <span className='text-sm text-red-600'>{errors.email.message}</span>}
                
                <label className='mt-2'>Password:</label>
                <input 
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.password && <span className='text-sm text-red-600'>{errors.password.message}</span>}

                <div className='flex flex-row justify-between mt-4'>
                  <div className='flex flex-col'>
                    <h1 className="hover:underline hover:text-root-red cursor-pointer my-auto text-sm">
                      <Link href="/forgot-password">Forgot Password?</Link>
                    </h1>
                    <h1 className="hover:underline hover:text-root-red cursor-pointer my-auto text-sm">
                      <Link href="/register">Register?</Link>
                    </h1>
                  </div>
                  
                  <input 
                    type='submit'
                    value={isSubmitting ? 'Loading...' : 'Login'}
                    className="bg-root-red text-white rounded py-2 px-4"  
                  />
                </div>
              </form>
            </div>
            :
            <div className='flex flex-col justify-center'>
              <h1 className='mx-auto mt-6'>Please enter OTP sent to</h1>
              <h1 className='mx-auto text-root-red underline'>{email}</h1>
              <div className="flex flex-col justify-center pt-4">
                {error && <span className='text-red-500 text-sm self-center'>{error}</span>}
                <input
                  type="text"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  className="border p-2 rounded mt-2 mx-auto text-center w-48"
                  placeholder="Enter OTP here"
                  onKeyDown={(e) => e.key === 'Enter' && handleOtpSubmit()}
                />
                <button
                  type="submit"
                  value="Submit"
                  className="bg-root-red text-white rounded mx-auto py-2 px-4 w-48 mt-2"
                  onClick={() => handleOtpSubmit()}
                >
                  {isLoading ? 'Verifying...' : 'Verify Login'}
                </button>
              </div>
            </div>
          }
        </div>
      </main>
    </>
  )

}
