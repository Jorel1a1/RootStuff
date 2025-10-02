import { useEffect } from "react"
import { useAppContext } from "../../context/state.js"
import { useRouter } from 'next/router'

export const useUser = ({ redirectTo }) => {
  const { user, loading } = useAppContext()
  const router = useRouter()

  useEffect(() => {
    if (!redirectTo) {
      if (!user) {
        router.push(redirectTo)
      }
    }
  }, [loading, user])

  return user
}
