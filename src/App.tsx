import { Routes, Route } from "react-router-dom";
import UserDetails from "./pages/UserDetails";
import Users from "./pages/Users";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Users />}></Route>
        <Route path="/users/:id" element={<UserDetails />}></Route>
      </Routes>
    </>
  );
}

export default App;