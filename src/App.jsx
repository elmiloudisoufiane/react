import React from "react";
import users from "./data/data";
import "./App.css";
import Footer from "./components/footer";

function App() {

  return (
    <>
        {users.map((user) =>
          <div className="user-card" key={user.id}>
            <p>username : {user.name}</p>
            <p>age : {user.age}</p>
          </div>
        )}
      <Footer />
    </>
  );
}

export default App;