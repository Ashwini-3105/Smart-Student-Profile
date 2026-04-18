function Profile({ onReset }) {
  const data = JSON.parse(localStorage.getItem("student"));

  if (!data) {
    return <p style={{ textAlign: "center" }}>No Data Found</p>;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Student Profile</h2>

      <p>Name: {data.name}</p>
      <p>Roll No: {data.roll}</p>
      <p>Branch: {data.branch}</p>
      <p>Email: {data.email}</p>

      <button onClick={onReset}>Reset</button>
    </div>
  );
}

export default Profile;