import axios from 'axios';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function Api() {

    const url = 'https://68e8ec1ef2707e6128cccb43.mockapi.io/todo/student';

    const [users, setUsers] = useState([]);

    const [newUser, setNewUser] = useState({
        name: "",
        age: "",
        img_url: "",
        details: ""
    });

    // edit state
    const [editId, setEditId] = useState(null);

    // ================= GET DATA =================
    const getdata = async () => {
        try {
            const response = await axios.get(url);
            setUsers(response.data);
        } catch (error) {
            toast.error("Failed to fetch data");
        }
    };

    // ================= DELETE =================
    const deleteUser = async (id) => {
        try {

            await axios.delete(`${url}/${id}`);

            setUsers(users.filter(user => user.id !== id));

            toast.success("User deleted successfully!");

        } catch (error) {
            toast.error("Failed to delete user.");
        }
    };

    // ================= ADD USER =================
    const addUser = async () => {

        // required validation
        if (!newUser.name || !newUser.img_url) {
            toast.error("Please fill required fields!");
            return;
        }

        try {

            const { data } = await axios.post(url, newUser);

            setUsers([...users, data]);

            toast.success("User added!");

            setNewUser({
                name: "",
                age: "",
                img_url: "",
                details: ""
            });

        } catch (error) {
            toast.error("Error adding user");
        }
    };

    // ================= EDIT BUTTON =================
    const editUser = (user) => {

        setNewUser({
            name: user.name,
            age: user.age,
            img_url: user.img_url,
            details: user.details
        });

        setEditId(user.id);
    };

    // ================= UPDATE USER =================
    const updateUser = async () => {

        // required validation
        if (!newUser.name || !newUser.img_url) {
            toast.error("Please fill required fields!");
            return;
        }

        try {

            const { data } = await axios.put(
                `${url}/${editId}`,
                newUser
            );

            const updatedUsers = users.map((user) =>
                user.id === editId ? data : user
            );

            setUsers(updatedUsers);

            toast.success("User updated successfully!");

            // reset
            setEditId(null);

            setNewUser({
                name: "",
                age: "",
                img_url: "",
                details: ""
            });

        } catch (error) {
            toast.error("Failed to update user");
        }
    };

    useEffect(() => {
        getdata();
        console.log('api called');
    }, []);

    return (

        <div className="flex flex-wrap gap-6 justify-center p-5">

            {/* FORM */}
            <div className="w-64 bg-white rounded-xl shadow-md p-4 flex flex-col gap-3">

                <input
                    value={newUser.name}
                    placeholder="Name *"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setNewUser({ ...newUser, name: e.target.value })
                    }
                />

                <input
                    value={newUser.age}
                    placeholder="Age"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setNewUser({ ...newUser, age: e.target.value })
                    }
                />

                <input
                    value={newUser.img_url}
                    placeholder="Image URL *"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setNewUser({ ...newUser, img_url: e.target.value })
                    }
                />

                <input
                    value={newUser.details}
                    placeholder="Details"
                    className="border p-2 rounded"
                    onChange={(e) =>
                        setNewUser({ ...newUser, details: e.target.value })
                    }
                />

                {
                    editId ? (
                        <button
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                            onClick={updateUser}
                        >
                            Update User
                        </button>
                    ) : (
                        <button
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                            onClick={addUser}
                        >
                            Add User
                        </button>
                    )
                }

            </div>

            {/* USERS */}
            {
                users.map((user) => (

                    <Link
                        to={`/user/${user.id}`}
                        key={user.id}
                    >

                        <div

                            className="w-64 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                        >

                            <img
                                src={user.img_url}
                                alt={user.name}
                                className="w-full h-40 object-cover"
                            />

                            <div className="p-4 text-center">

                                <h2 className="text-lg font-semibold">
                                    {user.name}
                                </h2>

                                <p className="text-gray-600 text-sm">
                                    Age: {user.age}
                                </p>

                                <p className="text-gray-500 text-sm mt-1">
                                    {user.details}
                                </p>

                                <div>

                                    <button
                                        onClick={() => editUser(user)}
                                        className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2 hover:bg-blue-600 transition"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteUser(user.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg m-2 hover:bg-red-600 transition"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>
                    </Link>

                ))
            }

        </div>
    )
}