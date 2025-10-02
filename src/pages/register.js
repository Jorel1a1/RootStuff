import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import { useAppContext } from '../context/state'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import axios from 'axios'

import Alert from '@mui/material/Alert'
import Tooltip from '@mui/material/Tooltip';

export default function Regiser() {

  const { user } = useAppContext()
  const router = useRouter()

  useEffect(() => {
    if (user) router.push('/')
  })

  const { register, formState: { errors, isSubmitting }, handleSubmit } = useForm()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [verificationKey, setVerificationKey] = useState("")
  const [otp, setOtp] = useState("")

  const [isLoading, setIsLoading] = useState(false)
  const [isUserActivated, setIsUserActivated] = useState(false)
  const [error, setError] = useState("")

  const onRegisterSubmit = async (data) => {
    setError("")
    const { name, email, password, studentId } = data

    try {
      await axios({
        method: 'post',
        url: '/api/user/register',
        data: { name, email, password, studentId }
      })

      const result = await axios({
        method: 'post',
        url: '/api/user/email/otp',
        data: { email, type: "VERIFICATION" }
      })

      const { Status, Details } = result.data

      if (Status === 'Success') {
        setVerificationKey(Details)
        setEmail(email)
      }
    } catch (error) {
      const errMsg = error.response.data

      if (errMsg === 'email already exist') setError('User already exists.')
      else if (errMsg === 'email is not sutd student email') setError('Please enter your SUTD student email.')
      else if (errMsg === 'studentId already exist') setError('Student ID already exists.')
      else setError(errMsg)
    }
  }

  const handleOtpSubmit = async () => {
    setIsLoading(true)

    try {
      if (!otp) setError('Please enter your OTP')
      else if (isNaN(parseInt(otp))) setError('Please enter a valid OTP')
      else {
        await axios({
          method: 'post',
          url: '/api/user/verify/otp',
          data: {
            verification_key: verificationKey,
            otp: parseInt(otp),
            check: email
          }
        })
  
        setIsUserActivated(true)
        setTimeout(() => router.push('/login'), 3000)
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
    <div>
      <Head>
        <title>ROOT Admin | Register</title>
        <meta charSet='utf-8'/>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className='flex justify-center bg-root-red min-h-screen'>
        <div className='flex flex-col border bg-white shadow-md rounded-lg p-12 pt-16 my-auto w-96'>
          <Image src="/images/logo/root_logo.svg" alt='root logo' width={100} height={100} />
          {!verificationKey ? 
            <div className='flex flex-col'>
              <h1 className='mx-auto m-4 mt-6'>Register for ROOT Site</h1>
              {error && <Alert severity='error' className='mb-2'>{error}</Alert>}
              <form onSubmit={handleSubmit(onRegisterSubmit)} className="flex flex-col" id="register-form">
                <label>Name:</label>
                <input 
                  {...register("name",
                    { required: "Name is required" }
                  )}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.name && <span className='text-sm text-red-600'>{errors.name.message}</span>}

                <label className='mt-2'>Student ID:</label>
                <input 
                  {...register("studentId", {
                    required: "Student ID is required",
                    minLength: {
                      value: 7,
                      message: "Student ID is not valid"
                    },
                    maxLength: {
                      value: 7,
                      message: "Student ID is not valid"
                    },
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.studentId && <span className='text-sm text-red-600'>{errors.studentId.message}</span>}

                <label className='mt-2'>Email:</label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    validate: value => value.endsWith('@mymail.sutd.edu.sg') || "Please enter a valid SUTD email"
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.email && <span className='text-sm text-red-600'>{errors.email.message}</span>}

                <label className='mt-2'>Password:</label>
                <input 
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: 'Password has to be at least 8 characters long'
                    },
                    onChange: (e) => setPassword(e.target.value)
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.password && <span className='text-sm text-red-600'>{errors.password.message}</span>}

                <label className='mt-2'>Confirm Password:</label>
                <input 
                  type="password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: value => value === password || 'Passwords do not match'
                  })}
                  className="border border-gray-400 p-1 rounded"
                />
                {errors.confirmPassword && <span className='text-sm text-red-600'>{errors.confirmPassword.message}</span>}

                <div className='flex flex-row mt-4'>
                  <input
                    type='checkbox'
                    name='pdpa'
                    {...register('pdpa', {
                      required: "Please check PDPA to register",
                    })}
                    id='pdpa'
                    className='self-center mr-1'
                  />

                  <Tooltip title="By agreeing to this, I agree the ROOT may collect, use and disclose the information above within the planning committee for planning purposes and functionality of certain features (e.g. locker booking). My personal data will not be retained and will be disposed off appropriately if I submit a request to remove my details.">
                    <label className='self-center text-sm' htmlFor='pdpa'>I agree to the PDPA Clause</label>
                  </Tooltip>
                </div>
                {errors.pdpa && <span className='text-sm text-red-600'>{errors.pdpa.message}</span>}

                <div className='flex flex-row justify-between mt-4'>
                  <div className='flex flex-col'>
                    <h1 className="my-auto text-sm">
                      Have an account?
                    </h1>
                    <h1 className="hover:underline hover:text-root-red cursor-pointer my-auto text-sm">
                      <Link href="/login">Login here</Link>
                    </h1>
                  </div>
                  <input 
                    type="submit" 
                    value={isSubmitting ? 'Loading...' : 'Register'}
                    className="bg-root-red text-white rounded py-2 px-4 cursor-pointer"  
                  />
                </div>
              </form>
            </div>
            :
            !isUserActivated ?
              <div className='flex flex-col justify-center'>
                <h1 className='mx-auto mt-6 text-center'>Please enter OTP sent to</h1>
                <h1 className='mx-auto text-root-red underline'>{email}</h1>
                <h1 className='mx-auto text-center'>for verification</h1>
                <div className="flex flex-col justify-center pt-4">
                  {error && <span className='text-red-500 text-sm self-center'>{error}</span>}
                  <input
                    type="text"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    className="border border-gray-400 p-1 rounded mt-2 mx-auto text-center w-48"
                    placeholder="Enter OTP here"
                    onKeyDown={(e) => e.key === 'Enter' && handleOtpSubmit()}
                  />
                  <button
                    type="submit"
                    value="Submit"
                    className="bg-root-red text-white rounded mx-auto py-2 px-4 w-48 mt-2"
                    onClick={() => handleOtpSubmit()}
                  >
                    {isLoading ? 'Verifying...' : 'Verify Email'}
                  </button>
                </div>
              </div>
            :
              <div className='flex flex-col justify-center'>
                <h1 className='text-center mt-4 mx-auto'>{"Great! You'll be redirected to Login in a few seconds..."}</h1>
              </div>
          }
        </div>
      </main>
    </div>
  )
}