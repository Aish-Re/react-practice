import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

interface User {
    id : number;
    name : string;
    email : string;
    phone : string
}

function Users() {
    const navigate = useNavigate();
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
            const response = await axios.get("https://jsonplaceholder.typicode.com/users");

            setUsers(response.data);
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
    
    const totalPages = Math.ceil(FilteredUsers.length / usersPerPage);

    async function deleteUser(id:number) {
        try{
            await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);

            const updatedUsers = users.filter(user => user.id !== id);
            setUsers(updatedUsers);
        }
        catch(error){
            setError("Failed to delete users");
        }
    };

    async function editUser(id : number) {
        const newName = prompt("Enter the Name : ");

        if (!newName)
            return;
        
        try{
            await axios.patch(`https://jsonplaceholder.typicode.com/users/${id}`,
            {
                name : newName
            }
            );

            const editedUsers = users.map(user => {
                if (user.id === id)
                    return {...user, name : newName}
                return user;
            })
            setUsers(editedUsers);
        }

        catch(error){
            setError("Failed to edit users")
        }

    }
    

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

            <div className="button-add">
                <button onClick={() => navigate("/users/add")}>Add User</button>
            </div>

        
            <div>
                {FilteredUsers.length === 0 ? <p>No results found</p> : 
                    (currentUsers.map(user => (
                        <div key={user.id}>
                            <Link to = {`users/${user.id}`}>
                                <h3>{user.name}</h3> 
                            </Link>
                            <button onClick={() => {editUser(user.id)}}>Edit</button>
                            <button onClick={() => {deleteUser(user.id)}}>X</button>
                        </div>
                    )))}
            </div>

            <div className="buttons-prev-next">
                <button 
                    onClick={() => setCurrentPage(currentPage-1)}
                    disabled = {currentPage === 1}
                >Prev</button>

                <button 
                    onClick={() => setCurrentPage(currentPage+1)}
                    disabled = {currentPage === totalPages}
                >Next</button>
            </div>

        </section>
    );
}

export default Users;

