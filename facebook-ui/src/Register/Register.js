import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const registerUser = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/users/register", {
      name,
      email,
      password
    });

    console.log(res.data);
    alert(res.data.message); // ✅ correct

  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Register failed");
  }
};
return(

<div className="registerPage">

<div className="registerBox">

<h2>Create Account</h2>

<input
type="text"
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="registerBtn"
onClick={registerUser}
>
Create Account
</button>

</div>

</div>

)

}

export default Register;