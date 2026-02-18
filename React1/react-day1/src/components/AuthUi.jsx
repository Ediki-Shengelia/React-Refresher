import React, { useState } from "react";

const AuthUi = () => {
  const [isLoggedIn, setIsLOggedIn] = useState(false);

  
  return (
    <div>
      <h2>Auth UI</h2>
      {isLoggedIn ? (
        <>
          <p>Welcome back edo!</p>
          <button onClick={() => setIsLOggedIn(false)}>Log out</button>
        </>
      ) : (
        <>
          <p>You are not logged in</p>
          <button onClick={() => setIsLOggedIn(true)}>Log in</button>
        </>
      )}
    </div>
  );
};

export default AuthUi;
