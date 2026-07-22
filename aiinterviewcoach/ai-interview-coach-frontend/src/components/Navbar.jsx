import { useNavigate } from "react-router-dom";

export default function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "20px",
                background: "#1976d2",
                color: "white"
            }}
        >

            <h2>AI Interview Coach</h2>

            <button onClick={logout}>

                Logout

            </button>

        </div>

    );

}