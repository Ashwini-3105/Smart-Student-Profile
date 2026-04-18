import { useState, useEffect } from "react";
import Register from "./components/Register";
import Profile from "./components/Profile";

function App() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("student"));
    if (data) setStudent(data);
  }, []);

  const handleReset = () => {
    localStorage.removeItem("student");
    setStudent(null);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Smart Student Profile</h1>

      {!student && <Register onRegister={setStudent} />}
      {student && <Profile onReset={handleReset} />}
    </div>
  );
}

export default App;