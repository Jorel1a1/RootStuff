import axios from '../../axiosConfig'
import { useAppContext } from '../../context/state'

const useRefreshToken = ()=>{
  const { setToken } = useAppContext()

  const refresh = async () => {
    const response = await axios.get('/api/user/jwt/refresh', { withCredentials:true })
    setToken(response.data.Token)

    return response.data.Token
  }
  
  return refresh
  
}
export default useRefreshToken;
