import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddUser(){
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullname : "",
        email : "",
        id : "",
        phone : ""
    }); 

    function handleChange(e : React.ChangeEvent<HTMLInputElement>){
        setFormData({...formData,[e.target.name] : e.target.value})
    }

    async function handleSubmit(e : React.SubmitEvent){
        e.preventDefault();

        try{
            const response = await axios.post("https://jsonplaceholder.typicode.com/users", formData);
            console.log(response.data);
            navigate("/");
        }
        catch(error){
            console.log("Failed to load users");
        }
    }

    return (
        <div>
            <h2>Add User</h2>

            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text"
                       name="fullname"
                       placeholder="Enter your name"
                       value={formData.fullname}
                       onChange={handleChange}
                />

                <label>Email</label>
                <input type="email"
                       name="email"
                       placeholder="Enter your email"
                       value={formData.email}
                       onChange={handleChange}
                />

                <label>ID</label>
                <input type="number"
                       name="id"
                       placeholder="Enter your ID"
                       value={formData.id}
                       onChange={handleChange}
                />

                <label>Phone</label>
                <input type="number"
                       name="phone"
                       placeholder="Enter your phone number"
                       value={formData.phone}
                       onChange={handleChange}
                />

                <button className="button-add">Add User</button>
            </form>
        </div>
    );
}

export default AddUser;