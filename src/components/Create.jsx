import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const header = { "Access-Control-Allow-Origin": "*" };

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("submit daba");
    axios.post("https://68e0bf9693207c4b47954150.mockapi.io/crud-0001", {
      name: name,
      email: email,
      header,
    })

    .then(()=> {
        navigate("/read");
    })
  };

  return (
    <div className="container">
      <form>
        <h2>Create Ok</h2>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            aria-describedby="emailHelp"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          onClick={handleSubmit}
          type="submit"
          className="btn btn-primary"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Create;
