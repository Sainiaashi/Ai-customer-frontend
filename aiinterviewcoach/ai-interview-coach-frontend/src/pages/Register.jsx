import { useState } from "react";

import { registerUser } from "../services/authService";

import { Link,useNavigate } from "react-router-dom";

export default function Register(){

const navigate=useNavigate();

const[fullname,setFullname]=useState("");

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const register=async(e)=>{

e.preventDefault();

try{

await registerUser({

fullname,

email,

password

});

alert("Registration Successful");

navigate("/");

}

catch{

alert("Registration Failed");

}

};

return(

<div>

<h1>Create Account</h1>

<form onSubmit={register}>

<input

placeholder="Full Name"

value={fullname}

onChange={(e)=>setFullname(e.target.value)}

/>

<br/><br/>

<input

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<br/><br/>

<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<br/><br/>

<button>

Register

</button>

</form>

<br/>

<Link to="/">

Login

</Link>

</div>

);

}