import { createContext, useContext, useState, useEffect } from "react";
import axios from "../axiosConfig";
import jwt from "jwt-decode";
import { ConfigProvider } from "antd";

const AppContext = createContext();

export function AppWrapper({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    // const authToken = localStorage.getItem("sutd-rootsite-auth-token")
    // axios.defaults.headers.common['auth-token'] = authToken
    //
    // if (authToken) {
    //
    //   axios({
    //     method: 'get',
    //     url: `/api/user/${jwt(authToken)._id}`,
    //   })
    //     .then(res => {
    //       const { user } = res.data
    //       console.log('Logged in user:', user)
    //       setUser(user)
    //     })
    //     .catch(err => console.log(err))
    // }

    const fetchData = async () => {
      let user;
      let accessToken;

      if (!token) {
        const response = await axios.get("/api/user/jwt/refresh", {
          withCredentials: true,
        });
        accessToken = response.data.Token;
        user = jwt(accessToken);
        setToken(accessToken);
      } else {
        user = jwt(token);
        accessToken = token;
      }

      const result = await axios({
        method: "get",
        url: `/api/user/${user._id}`,
        headers: { 'Authorization': "Bearer " + accessToken }
      })

      setUser(result.data);
      setLoading(false);
    };

    fetchData();
  }, [token]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        category,
        setCategory,
        loading,
        setToken,
        token,
      }}
    >
      <ConfigProvider
        theme={{
          components: {
            Carousel: { arrowSize: 24, arrowOffset: 24 },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
