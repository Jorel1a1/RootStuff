import { useState, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import axios from 'axios'

import { useAppContext } from '../context/state'

export default function ForgotPassword() {

  const { user } = useAppContext()
  const router = useRouter()

  useEffect(() => {
    if (user) router.push('/') // Bring user to homepage if they're logged in
  })
  
  const { register, formState: { errors }, handleSubmit} = useForm()

  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [doubleNewPassword, setDoubleNewPassword] = useState("")
  const [isPasswordUpdated, setIsPasswordUpdated] = useState(false)

  const [otp, setOtp] = useState("")
  const [verificationKey, setVerificationKey] = useState(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function onForgetPasswordSubmit(data) {
    const config = {
      method: 'post',
      url: '/api/user/email/otp',
      data: { email: data.email, type: 'FORGET' }
    }

    setError("")
    setIsLoading(true)

    try {
      const res = await axios(config)

      const { Status, Details } = res.data
      if (Status === 'Success') {
        setVerificationKey(Details)
        setIsLoading(false)
        setEmail(data.email)
        setNewPassword(data.password)
        setDoubleNewPassword(data.confirmPassword)
      }
    } catch (error) {
      const errMsg = error.response.data
      if (errMsg === "user doesn't exist") setError("User doesn't exist")
    }

    setIsLoading(false)
  }

  async function verifyForgetPassword() {
    console.log(email)
    const config = {
      method: 'post',
      url: '/api/user/verify/otp',
      data: {
        verification_key: verificationKey,
        otp: parseInt(otp),
        check: email,
        newPassword,
        doubleNewPassword
      }
    }

    setError("")
    setIsLoading(true)

    try {
      if (!otp) setError('Please enter your OTP')
      else if (isNaN(parseInt(otp))) setError('Please enter a valid OTP')
      else {
        const res = await axios(config)
        setIsPasswordUpdated(true)
        setTimeout(() => router.push('/login'), 3000)
      }
    } catch (error) {
      const { Status, Details } = error.response.data
      setError(Details)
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
          <Image src="/images/logo/root_logo.svg" alt="root logo" width={100} height={100}/>
          <h1 className="self-center mt-6 m-2 pl-2">Change Password</h1>
          {!verificationKey ? 
            <>
              {error && <span className="text-accentColor">{error}</span>}

              <form onSubmit={handleSubmit(onForgetPasswordSubmit)} className="flex flex-col">

                {/* Email */}
                <label className='mt-2'>Email:</label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    validate: value => value.endsWith('@mymail.sutd.edu.sg') || "Please enter a valid SUTD email"
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.email && <span className='text-sm text-red-600'>{errors.email.message}</span>}

                {/* Password */}
                <label className='mt-2'>Password:</label>
                  <input 
                    type="password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: 'Password has to be at least 8 characters long'
                      },
                      onChange: (e) => setNewPassword(e.target.value)
                    })}
                    className="border border-gray-400 p-1 rounded"
                  />
                  {errors.password && <span className='text-sm text-red-600'>{errors.password.message}</span>}

                  {/* Confirm Password */}
                  <label className='mt-2'>Confirm Password:</label>
                  <input 
                    type="password"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: value => value === newPassword || 'Passwords do not match'
                    })}
                    className="border border-gray-400 p-1 rounded"
                  />
                  {errors.confirmPassword && <span className='text-sm text-red-600'>{errors.confirmPassword.message}</span>}

                <div className="flex flex-row mt-6 justify-end">
                  <input 
                    type="submit"
                    className="bg-root-red text-white rounded py-2 px-4 cursor-pointer" 
                    value={isLoading ? 'Loading...' : 'Change Password'}
                  />
                </div>
              </form>
            </>
            :
            <>
              {!isPasswordUpdated ? 
                <>
                  <h1 className="text-center">Please enter the OTP sent to:</h1>
                  <h1 className="text-center text-root-red">{email}</h1>
                  <input 
                    className="place-self-center rounded mt-4 p-2 border-2 w-48 text-center text-lg"
                    type="text"
                    placeholder="Enter OTP here"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && verifyForgetPassword()}
                  />
                  <button className="place-self-center rounded mt-2 bg-root-red text-white p-2 w-48" onClick={() => verifyForgetPassword()}>
                    {isLoading ? 'Verifying...' : 'Verify'}
                  </button>
                  {error && <span className="text-red-500 mt-4 text-center">{error}</span>}
                </>
                :
                <>
                  <h1 className="text-center my-4">Your Password has been updated! Redirecting to Login...</h1>
                </>
              }
            </>
          }
        </div>
      </main>
    </>
  )
}