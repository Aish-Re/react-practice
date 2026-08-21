import { Routes, Route } from "react-router-dom";
import UserDetails from "./pages/UserDetails";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Users />}></Route>
        <Route path="/users/:id" element={<UserDetails />}></Route>
        <Route path="/users/add" element={<AddUser />}></Route>
      </Routes>
    </>
  );
}

export default App;