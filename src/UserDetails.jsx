import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export default function UserDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const url = `https://68e8ec1ef2707e6128cccb43.mockapi.io/todo/student/${id}`;

    const getSingleUser = async () => {

        try {

            const response = await axios.get(url);

            setUser(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        getSingleUser();
    }, []);


    if (loading) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <h1 className='text-2xl font-bold'>Loading...</h1>
            </div>
        )
    }

    return (

        <div className='min-h-screen bg-gray-100 flex justify-center items-center p-5'>

            {


                <div className='bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden md:flex'>


                    <div className='md:w-1/2'>

                        <img
                            src={user.img_url}
                            alt={user.name}
                            className='w-full h-full object-cover'
                        />

                    </div>


                    <div className='md:w-1/2 p-8 flex flex-col justify-center'>

                        <p className='text-blue-500 font-semibold text-sm uppercase tracking-widest'>
                            Student Profile
                        </p>

                        <h1 className='text-4xl font-bold mt-2 text-gray-800'>
                            {user.name}
                        </h1>

                        <div className='mt-5 space-y-3'>

                            <div className='bg-gray-100 p-4 rounded-xl'>

                                <p className='text-gray-500 text-sm'>
                                    Age
                                </p>

                                <h2 className='text-xl font-semibold text-gray-800'>
                                    {user.age}
                                </h2>

                            </div>

                            <div className='bg-gray-100 p-4 rounded-xl'>

                                <p className='text-gray-500 text-sm'>
                                    Details
                                </p>

                                <p className='text-gray-700 mt-1 leading-relaxed'>
                                    {user.details}
                                </p>

                            </div>

                        </div>


                        <div className='flex gap-4 mt-8'>

                            <button
                                onClick={() => navigate(-1)}
                                className='bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition'
                            >
                                Back
                            </button>

                            <button
                                className='bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 hover:scale-105 transition'
                            >
                                Contact
                            </button>

                        </div>

                    </div>

                </div>

            }

        </div>
    )
}