import React, { createContext, useState, useEffect } from 'react'
import { GetLocalS, setLocalS } from '../utility/Localstorage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserdata] = useState(null)

  useEffect(() => {
    setLocalS();
    const { employee, admin } = GetLocalS();
    setUserdata({ employee, admin });
  }, [])
  
  return (
    <AuthContext.Provider value={userData}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider