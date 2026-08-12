import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

interface User {
    id : number;
    name : string;
    email : string;
    phone : string
}

function UserDetails() {
    const [user, setUser] = useState<User | null>(null);
    const { id } = useParams();
    const [loadingState, setLoadingState] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchUser();
    },[id]);

    async function fetchUser() {
        try{
            const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
            setUser(response.data);
        }
        catch(error){
            setError("Failed to load users");
        }
        finally{
            setLoadingState(false);
        }
    }

    if (loadingState) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!user) {
        return <p>No user found.</p>;
    }

    return(
        <div>
            <h3>{user.name}</h3>
            <p>Email : {user.email}</p>
            <p>ID : {user.id}</p>
            <p>Phone : {user.phone}</p>

            <button onClick={()=> navigate("/")}>Back To Users</button>
        </div>
    );
}

export default UserDetails;