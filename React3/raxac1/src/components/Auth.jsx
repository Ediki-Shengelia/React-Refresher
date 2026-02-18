import React, { useState } from "react";

const Auth = ({ data }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function clickFunc() {
    setIsLoading(true);
    setTimeout(() => {
      if (data.name == "edo" && data.password=="123") {
        setIsLoggedIn(true);
      }else if(isLoggedIn && data.length>0){
        setIsLoggedIn(!isLoggedIn);
      }else{
        setIsLoggedIn(false);
      }
      setIsLoading(false);
    }, 3000);
  }
  return (
    <form>
      {isLoading && <p>Loading ...</p>}

      {!isLoading && isLoggedIn && (
        <>
          <p>Welcome back Edo!</p>
          <button onClick={clickFunc}>Log out</button>
        </>
      )}

      {!isLoading && !isLoggedIn && (
        <>
          <p>You are logged out!</p>
          <button onClick={clickFunc}>Log in</button>
        </>
      )}
    </form>
  );
};

export default Auth;
