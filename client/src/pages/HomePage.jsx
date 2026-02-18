import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { logoutUser } from '../service/authApi';

const HomePage = () => {
    const navigate= useNavigate();
    const {user, logout} = useSession();
    const handleLogout = async() => {
        try{
            const {data} = await logoutUser();
            logout(data);
            navigate("/login");
        }catch(error){
            console.log("Logout error: ", error.message);
        }
    };
    return (
        <div className=" inline-block bg-gray-100 rounded-lg shadow-md p-4 mx-auto mt-40 mb-60">
            <h2 className='text-xl font-semibold mb-4'>Welcome, {user.username}!</h2>
            <p className='text-gray-600 mb-6'>You have successfully logged in and verified your 2FA.</p>
            <button type="button" className='mt-4 bg-red-500 text-white px-4 py-2 rounded' onClick={handleLogout}>Logout</button>
        </div>    
    );
};

export default HomePage;