import { UserList } from "./components/UserList";
import { AddUser } from "./components/AddUser";
import { Login } from "./components/Login";
import { useEffect } from "react";
import api from "./components/api";

function App() {
  useEffect(() => {
    api.get('/api/v1/items')
      .catch(() => console.log("User is not logged in"));
  }, []);
  
  return (
    <div>
      <h1>Users</h1>
      {/* <Login /> */}
      {/* <AddUser /> */}
      <UserList />
    </div>
  );
}

export default App;