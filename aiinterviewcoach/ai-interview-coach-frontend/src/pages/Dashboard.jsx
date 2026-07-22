import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {

    const navigate = useNavigate();

    return (

        <div>

            <Navbar />

            <div style={{ padding: 30 }}>

                <h1>Welcome Back 👋</h1>

                <br/>

                <button
                    onClick={() => navigate("/resume")}
                >
                    Upload Resume
                </button>

                <br/><br/>

                <button
                    onClick={() => navigate("/questions")}
                >
                    View Interview Questions
                </button>

            </div>

        </div>

    );

}