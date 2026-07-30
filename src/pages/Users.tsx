import { useEffect, useState } from "react";

interface User {
    id : number;
    name : string;
    email : string;
}

function Users() {
    const [users, setUsers] = useState<User[]>([]);

    const [loadingState, setLoadingState] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");


    useEffect(() => {
        fetchUsers();
    },[]);

    async function fetchUsers() {
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");

            if (!response.ok) {
                throw new Error("Failed to fetch the users");
            }

            const result = await response.json();

            setUsers(result);
        }
        catch(error){
            setError("Failed to load users");
        }
        finally{
            setLoadingState(false);
        }
    }

    // console.log(users);

    if (loadingState === true) {
        return (
            <p>Fetching Users...</p>
        )
    }

    if (error) {
        return (
            <p>{error}</p>
        )
    }

    const FilteredName = users.filter(
        user => user.name.toLowerCase().includes(search.toLowerCase())
    );

    const SortedName = [...FilteredName].sort((a,b) => a.name.localeCompare(b.name))
    

    return (
        <section>
            <div>
                <input
                    type="text"
                    placeholder="Search Users..." 
                    onChange={(e) => {setSearch(e.target.value)}}
                 />
            </div>
        
            <div>

                {FilteredName.length === 0 ? <p>No results found</p> : 
                    (SortedName.map(user => (
                        <div key={user.id}>
                            <h3>{user.name}</h3>
                        </div>
                    )))}

            </div>
        </section>
    );
}

export default Users;

