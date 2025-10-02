import { axiosPrivate } from "../../axiosConfig";
import { useEffect } from 'react';
import useRefreshToken from './useRefreshToken'
import { useAppContext } from '../../context/state'

const useAxiosPrivate = () => {
  const refresh = useRefreshToken();
  const { token } = useAppContext();

  useEffect(() => {
    const requestIntercept = axiosPrivate.interceptors.request.use(
      config => {
        if (!config.headers.common['Authorization']) {
          config.headers.common['Authorization'] = "Bearer " + token
        }
        return config
      }, 
      error => Promise.reject(error)
    )

    const responseIntercept = axiosPrivate.interceptors.response.use(
      response => response,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.reponse?.status === 403 && !prevRequest?.sent) {
          prevRequest.sent = true
          const newAccessToken = await refresh()
          prevRequest.headers.common['Authorization'] = "Bearer " + newAccessToken
          return axiosPrivate(prevRequest)
        }
        return Promise.reject(error)
      }
    )

    return () => {
      axiosPrivate.interceptors.request.eject(requestIntercept)
      axiosPrivate.interceptors.response.eject(responseIntercept)
    }
  }, [token, refresh])

  return axiosPrivate
}

export default useAxiosPrivate;
