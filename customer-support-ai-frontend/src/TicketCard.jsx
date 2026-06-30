import api from "./api";

function TicketCard({ ticket, onRefresh }) {

    const updateStatus = async (status) => {

        try {

            await api.put(`/tickets/${ticket.id}/status?status=${status}`);

            onRefresh();

        } catch (error) {
            console.error(error);
            alert("Failed to update status");
        }
    };

    return (

        <div className="card">

            <h3>{ticket.customerName}</h3>

            <p><strong>Email:</strong> {ticket.email}</p>

            <p><strong>Complaint:</strong> {ticket.complaint}</p>

            <p><strong>Category:</strong> {ticket.category}</p>

            <p><strong>Priority:</strong> {ticket.priority}</p>

            <p><strong>AI Reply:</strong> {ticket.aiResponse}</p>

            <p><strong>Status:</strong> {ticket.status}</p>

            <div className="buttons">

                <button onClick={() => updateStatus("OPEN")}>
                    OPEN
                </button>

                <button onClick={() => updateStatus("IN_PROGRESS")}>
                    IN PROGRESS
                </button>

                <button onClick={() => updateStatus("CLOSED")}>
                    CLOSED
                </button>

            </div>

        </div>

    );
}

export default TicketCard;