import { useState } from "react";

function Register({ onRegister }) {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    branch: "",
    email: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    localStorage.setItem("student", JSON.stringify(student));
    onRegister(student);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Register Student</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
      <input name="roll" placeholder="Roll No" onChange={handleChange} /><br /><br />
      <input name="branch" placeholder="Branch" onChange={handleChange} /><br /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />

      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;