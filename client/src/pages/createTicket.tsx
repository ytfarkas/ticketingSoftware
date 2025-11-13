import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/tickets", {
        title,
        description,
      });
      console.log("ticket created:", res.data);
    } catch (error) {
      console.error("error, ticket not created", error);
    }
  };

  const dashboardRedirect = () =>{
    navigate("/dashboard")
  }

  return (
    <div>
      <h1>Create Ticket</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style = {{display: "block", width: "50%", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          style = {{display: "block", width: "50%", marginBottom: "10px", resize: "vertical" }}

        />
        <button type="submit">Submit</button>
      </form>
      <button onClick={dashboardRedirect}>Cancel</button>

    </div>
  );
}

export default CreateTicket;