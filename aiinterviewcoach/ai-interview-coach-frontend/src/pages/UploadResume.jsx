import { useState } from "react";
import Navbar from "../components/Navbar";
import { uploadResume } from "../services/resumeService";

export default function UploadResume() {

    const [file, setFile] = useState(null);

    const submit = async (e) => {

        e.preventDefault();

        if (!file) {

            alert("Select a PDF");

            return;

        }

        const formData = new FormData();

        formData.append("file", file);

        try {

            const response = await uploadResume(formData);

            alert(response.data.message);

        }

        catch {

            alert("Upload Failed");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: 30 }}>

                <h2>Upload Resume</h2>

                <form onSubmit={submit}>

                    <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) =>
                            setFile(e.target.files[0])
                        }
                    />

                    <br/><br/>

                    <button>

                        Upload

                    </button>

                </form>

            </div>

        </div>

    );

}