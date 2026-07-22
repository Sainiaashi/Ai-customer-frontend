import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await loginUser({

                email,
                password

            });

            const token =
                response.data.msg.split("token:")[1].trim();

            localStorage.setItem("token", token);

            navigate("/dashboard");

        }

        catch {

            alert("Invalid Credentials");

        }

    };

    return (

        <div>

            <h1>AI Interview Coach</h1>

            <form onSubmit={login}>

                <input

                    type="email"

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

                    Login

                </button>

            </form>

            <br/>

            <Link to="/register">

                Create Account

            </Link>

        </div>

    );

}