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
    const [currentPage, setCurrentPage] = useState(1);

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

    const FilteredUsers = users.filter(
        user => user.name.toLowerCase().includes(search.toLowerCase())
    );

    const SortedUsers = [...FilteredUsers].sort((a,b) => a.name.localeCompare(b.name));

    const usersPerPage = 3;
    const lastIndex = usersPerPage * currentPage;
    const firstIndex = lastIndex - usersPerPage;
    const currentUsers = SortedUsers.slice(firstIndex, lastIndex);
    
    const totalPages = Math.ceil(users.length / usersPerPage) 

    return (
        <section>
            <div>
                <input 
                    type="text"
                    placeholder="Search Users..." 
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>
        
            <div>
                {FilteredUsers.length === 0 ? <p>No results found</p> : 
                    (currentUsers.map(user => (
                        <div key={user.id}>
                            <h3>{user.name}</h3>
                        </div>
                    )))}
            </div>

            <div>
                <button 
                    onClick={() => setCurrentPage(currentPage-1)}
                    disabled = {currentPage === 1}
                >Prev</button>

                <button 
                    onClick={() => setCurrentPage(currentPage+1)}
                    disabled = {currentPage === 4}
                >Next</button>
            </div>

        </section>
    );
}

export default Users;

