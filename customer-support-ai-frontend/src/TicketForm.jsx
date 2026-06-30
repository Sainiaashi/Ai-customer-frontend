import { useState } from "react";
import api from "./api";

function TicketForm({ onTicketCreated }) {

    const [customerName, setCustomerName] = useState("");
    const [email, setEmail] = useState("");
    const [complaint, setComplaint] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await api.post("/tickets", {
                customerName,
                email,
                complaint
            });

            setCustomerName("");
            setEmail("");
            setComplaint("");

            onTicketCreated();

        } catch (error) {
            console.error(error);
            alert("Failed to create ticket.");
        }

        setLoading(false);
    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <textarea
                placeholder="Describe your complaint..."
                rows="5"
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                required
            />

            <button type="submit">

                {
                    loading
                        ? "🤖 AI is Analyzing..."
                        : "Analyze & Create Ticket"
                }

            </button>

        </form>

    );

}

export default TicketForm;