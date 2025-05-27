import React, { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import { AuthContext } from "../context/authContext/AuthContext";
import { loginCall } from "../context/authContext/apiCalls";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {isFetching, dispatch} = useContext(AuthContext)

  const handleClick = (e) => {
    e.preventDefault();
    loginCall({ email, password }, dispatch);
  }

  return (
    <>
      <div className="register-page">
        <div className="register-bar d-flex">
          <img alt="logo" src="../assets/images/Netflix.png" />
        </div>
        <div className="login-form">
        <form>
            <h1>Sign In</h1>
            <input onChange={(e) => setEmail(e.target.value)} placeholder="Email or phone number" />
            <input onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <Button onClick={handleClick} disabled={isFetching} style={{ backgroundColor: "red", border: "none", borderRadius:"6px", height:"45px", width: "22rem" }}>Sign In</Button>
            <p>New to Netflix? <a href="/register"><b>Sign up now.</b></a></p>
            <small>This page is protected by Google reCAPTCHA to ensure you're not a bot.
            <b>Learn more.</b></small>
        </form>
        </div>
      </div>
    </>
  );
}

export default Login;