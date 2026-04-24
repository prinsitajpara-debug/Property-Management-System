import { createContext, useState, useContext } from "react";

const UserContext = createContext();



export const UserProvider = ({ children }) => {
  const [data, setdata] = useState([]);
  return <UserContext.Provider value={{ data, setdata }}>
    {children}
  </UserContext.Provider>
}

export const useUserdata = () => useContext(UserContext);