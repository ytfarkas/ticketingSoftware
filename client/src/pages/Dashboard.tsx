import React, {useEffect, useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";




interface Ticket{
    _id: string;
    title: string;
    description: string;
    status: string;
}

function Dashboard() {
    const[ticket, setTicket] = useState<Ticket[]>([]);
    const navigate = useNavigate();

    const logoutFunction = () => {
        localStorage.removeItem("token");
        navigate("/");
    };


    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/tickets");
                setTicket(res.data);
                
            } catch(error){
                console.error("error fetching ticket", error);

            }
        };
        fetchTicket();
    }, []);

    return(
        <div>
            <h1>Dashboard</h1>
            <ul>
                {ticket.map((t) => (
                    <li key = {t._id}>
                        <strong>{t.title}</strong> - {t.description} ({t.status})
                    </li>
                ))}
            </ul>

            <button onClick={() => navigate("/create")}>Create Ticket</button>
            <button onClick={logoutFunction}>Log out</button>

        </div>


    );
}

export default Dashboard;