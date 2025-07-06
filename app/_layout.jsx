import { Stack } from "expo-router";
import { UserDetailsContext } from "../context/UserDetailsContext";
import { useState } from "react";

export default function RootLayout() {
  const [userDetails, setUserdetails] = useState();
  return (
    <UserDetailsContext.Provider value={{userDetails, setUserdetails}}>
      <Stack
            screenOptions={{headerShown:false}}
      ></Stack>
    </UserDetailsContext.Provider>
    
  )
}
