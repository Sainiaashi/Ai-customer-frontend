import { useEffect, useState } from "react";
import api from "./api";
import TicketForm from "./TicketForm";
import TicketList from "./TicketList";
import "./App.css";

function App() {

  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    try {
      const response = await api.get("/tickets");
      setTickets(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  return (
    <div className="container">

      <h1>🤖 SupportSense AI</h1>

      <p>AI Powered Customer Support</p>

      <TicketForm onTicketCreated={loadTickets} />

      <hr />

      <TicketList
        tickets={tickets}
        onRefresh={loadTickets}
      />

    </div>
  );
}

export default App;