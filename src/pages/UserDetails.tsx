import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

            if (!response.ok) {
                throw new Error("Failed to fetch users")
            }

            const result = await response.json();
            setUser(result);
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