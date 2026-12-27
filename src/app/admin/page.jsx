"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {

  const router = useRouter()

  const [username, setUsername] = useState()
  const [password, setPassword] = useState("")
  const [buttonText,setButtonText]=useState("Login")

  const handleLogin = async (e) => {
    let regno=username;
setButtonText("Logging you in...")
    e.preventDefault()
    

    try {

      const res = await fetch("/backend/admin", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          regno,
          password
        })

      })

      const data = await res.json();

      if (data.success) {

        alert("Login Successful")

        router.push("/dashboard?admin=" + data.admin)

      } else {

        alert(data.message)

      }

    } catch (err) {

      console.log(err)
      alert("Login failed")

    }
    setButtonText("Login")

  }

  return (

    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#eef2ff,#f8f9ff)"
    }}>

      <form
        onSubmit={handleLogin}
        style={{
          width: "350px",
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
        }}
      >

        <h2 style={{ textAlign: "center" }}>Login</h2>

        <select name="role" id="role">
          <option value="none">Select role</option>
          <option value="principal"> Principal </option>
          <option value="hod">HOD</option>
          <option value="faculty">Faculty</option>
        </select>

        <input
          type="number"
          placeholder="Enter user id"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            height: "40px",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            height: "40px",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <button
          type="submit"
          style={{
            height: "40px",
            background: "blueviolet",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {buttonText}
        </button>
        

      </form>

    </div>

  )

}