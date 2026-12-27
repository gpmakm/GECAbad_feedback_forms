"use client";

import React, { useState } from "react";

const Page = () => {
  const [formData, setFormData] = useState({
    username: "",
    branch: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [buttontext, setButtonText] = useState("Register");
  const [loading,setLoading]=useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const  handleSubmit = async (e) => {
    //setButtonText("Registering...");
    e.preventDefault();
    setLoading(true);
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }


      await fetch("/backend/faculty-registration", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })      .then((response) => response.json())
      .then((data) => {
        console.log(loading);
        alert(data.message + data.userId)

      })
      .catch((error) => {
        console.error("Error:", error);
      });
      
setFormData({
  username: "",
    branch: "",
    password: "",
    confirmPassword: ""
})
    setError("");
    setLoading(false)
   //setButtonText("Register");
  

  };

  return (
    <div className="faculty-reg-container">
      <form className="faculty-reg-form" onSubmit={handleSubmit}>
        <h2 className="faculty-reg-title">Register</h2>

        <input
          type="text"
          name="username"
          placeholder=" Name"
          value={formData.username}
          onChange={handleChange}
          className="faculty-reg-input faculty-reg-username"
          required
        />

        <input
          type="text"
          name="branch"
          placeholder="branch e.g ME,DS,AI&ML"
          value={formData.branch}
          onChange={handleChange}
          className="faculty-reg-input faculty-reg-regno"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Create Password"
          value={formData.password}
          onChange={handleChange}
          className="faculty-reg-input faculty-reg-password"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="faculty-reg-input faculty-reg-confirm-password"
          required
        />

        {error && <p className="faculty-reg-error">{error}</p>}

        <button type="submit" className="faculty-reg-button">
          {
            loading ? "Registering":"Register"
          }
        </button>
      </form>
    </div>
  );
};

export default Page;