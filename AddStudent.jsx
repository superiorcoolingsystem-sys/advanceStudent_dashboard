import React, { useState } from "react";

function AddStudent() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit() {
    alert("Student Added: " + name);
    setName("");
    setEmail("");
  }

  return (
    <div>
      <h3>Add Student</h3>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddStudent;