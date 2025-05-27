import React, { useRef, useState } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const usernameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleStart = () => {
    setEmail(emailRef.current.value);
    setUsername(usernameRef.current.value);
  };

  const handleFinish = async (e) => {
    e.preventDefault();

    setPassword(passwordRef.current.value);

    try {
      await axios.post("auth/register", { username, email, password });
      navigate("/login");
    } catch (err) {
      console.log(err.response.data);
    }
  };

  return (
    <>
      <div className="register-page">
        <div className="register-bar d-flex">
          <img alt="logo" src="../assets/images/Netflix.png" />
          <Button
            onClick={() => navigate("/login")}
            style={{ backgroundColor: "red", border: "none" }}
          >
            Sign In
          </Button>
        </div>
        <div className="register-content">
          <h1>Unlimited movies, TV shows, and more.</h1>
          <h5>Watch anywhere, Cancel anytime.</h5>
          <p>
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          {!email ? (
            <div className="register-input">
              <input
                className="d-block"
                style={{ paddingLeft: "10px" }}
                type="email"
                placeholder="enter your email..."
                required
                ref={emailRef}
              />
              <input
                ref={usernameRef}
                style={{ paddingLeft: "10px" }}
                type="username"
                placeholder="enter your username..."
                required
              />
              <Button
                onClick={handleStart}
                style={{
                  backgroundColor: "red",
                  border: "none",
                  borderRadius: "0px",
                  height: "40px",
                }}
              >
                Get Started
              </Button>
            </div>
          ) : (
            <form className="register-password">
              <input
                type="password"
                placeholder="password"
                required
                ref={passwordRef}
              />

              <Button
                onClick={handleFinish}
                style={{
                  backgroundColor: "red",
                  border: "none",
                  borderRadius: "0px",
                  height: "40px",
                  width: "104px",
                }}
              >
                Start
              </Button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

export default Register;
