import TicketCard from "./TicketCard";

function TicketList({ tickets, onRefresh }) {

    if (tickets.length === 0) {
        return <p>No tickets found.</p>;
    }

    return (
        <div>

            <h2>Recent Tickets</h2>

            {
                tickets.map((ticket) => (
                    <TicketCard
                        key={ticket.id}
                        ticket={ticket}
                        onRefresh={onRefresh}
                    />
                ))
            }

        </div>
    );

}

export default TicketList;