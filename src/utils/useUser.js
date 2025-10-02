import { useEffect } from "react"
import { useAppContext } from "../context/state"
import { useRouter } from 'next/router'

export const useUser = ({ redirectTo }) => {
  const { user } = useAppContext()
  const router = useRouter()

  useEffect(() => {
    if (redirectTo) {
      if (!user) {
        router.push(redirectTo)
      }
    }
  }, [])

  return user
}