import React, { useState } from 'react'

const Auth2 = () => {
    const [isLoading,setisLoading]=useState(false);
    const [isLoggedIn,SetIsLoggedIn]=useState(false);

    function handleLogin(){
        setisLoading(true);

        setTimeout(() => {
            SetIsLoggedIn(true);
            setisLoading(false);
        }, 2000);
    }
  return (
    <div>
      {isLoading&&<p>Loading ...</p>}
      {!isLoading && isLoggedIn&&
      <>
        <p>Welcome back edo!</p>
        <button onClick={handleLogin}>Log out</button>
      </>
      }
      {!isLoading && !isLoggedIn&&
      <>
        <p>You are logged out</p>
        <button onClick={handleLogin}>LOg in</button>
      </>}
    </div>
  )
}

export default Auth2
