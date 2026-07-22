import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getQuestions } from "../services/questionService";

export default function InterviewQuestions() {

    const [questions, setQuestions] = useState([]);

    useEffect(() => {

        loadQuestions();

    }, []);

    const loadQuestions = async () => {

        try {

            const response = await getQuestions();

            setQuestions(response.data);

        }

        catch {

            alert("Unable to Load Questions");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: 30 }}>

                <h2>Interview Questions</h2>

                {

                    questions.map((q) => (

                        <div key={q.id}>

                            <h4>{q.question}</h4>

                            <hr/>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}