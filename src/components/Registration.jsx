import React, { useState } from "react";
import "./Registration.css";

const Registration = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [email, setEmail] = useState("");

  const [status, setStatus] = useState(true);
  const [passwordMatch, setPasswordMatch] = useState(true);
  const [emailValid, setEmailValid] = useState(true);

  const btnSubmitClick = () => {
    alert("Registration Successful ");
  }

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setRePassword("");
    setEmail("");
    setStatus(true);
    setPasswordMatch(true);
    setEmailValid(true);
  }

  const validateUsername = (value) => {
    setUsername(value);
    setStatus(value.length < 8);
  }

  const validatePassword = (value) => {
    setPassword(value);
    setPasswordMatch(value === rePassword);
  }

  const validateRePassword = (value) => {
    setRePassword(value);
    setPasswordMatch(password === value);
  }

  const validateEmail = (value) => {
    setEmail(value);

    // Simple Email Regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailValid(emailPattern.test(value));
  }

  return (
    <div>
      <table border="2">
        <tr>
          <td><h5>Registration</h5></td>
        </tr>

        <tr>
          <td>
            <input
              type="text"
              placeholder="Enter the user name"
              value={username}
              onChange={(e) => validateUsername(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="Enter the password"
              value={password}
              onChange={(e) => validatePassword(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="Retype your password"
              value={rePassword}
              onChange={(e) => validateRePassword(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => validateEmail(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <button
              disabled={status || !passwordMatch || !emailValid}
              onClick={btnSubmitClick}
            >
              Submit
            </button>
            &nbsp;
            <button onClick={btnResetClick}>Reset</button>
          </td>
        </tr>

        <tr>
          <td>
            <h5>
              
              Password Match: {passwordMatch ? "Yes " : "No "} <br />
             
            </h5>
          </td>
        </tr>

      </table>
    </div>
  );
}

export default Registration;