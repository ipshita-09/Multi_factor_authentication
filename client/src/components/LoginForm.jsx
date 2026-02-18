import React, { useState } from 'react';
import { Form, Link } from "react-router-dom";
import { register, loginUser} from "../service/authApi";

const LoginForm = ({ onLoginSuccess }) => {
    const [isRegister, setIsRegister]= useState(false);
    const [username, setUsername] =useState("");
    const [password, setPassword] =useState("");
    const [confirmpassword, setConfirmPassword] =useState("");
    const [error, setError] =useState("");
    const [message, setMessage] =useState("");

    const handleLogin =async(e) => {
        e.preventDefault();
        try {
            const {data}= await loginUser(username, password);
            setMessage(data.message);
            setUsername("");
            setPassword("");
            setError("");
            onLoginSuccess(data);
        }catch(error){
            console.log(" The err is: ", error.message);
            setUsername("");
            setPassword("");
            setMessage("");
            setError("Invalid login credetials");
        }
    };

    const handleResgister =async(e) => {
        e.preventDefault();
        try {
            const {data}= await register(username, password);
             setIsRegister(false);
            setMessage(data.message);
            setUsername("");
            setPassword("");
            setError("");
            setConfirmPassword("");
        }catch(error){
            console.log(" The err is: ", error.message);
            setUsername("");
            setPassword("");
            setConfirmPassword("");
            setMessage("");
            setError("Something went wrong during registration");
        }
    };
    const handleResgisterToggle =() => {
        setIsRegister(!isRegister);
        setError("");
        setMessage("");
    };

    return (
        <form onSubmit={isRegister ? handleResgister : handleLogin} 
              className="inline-block bg-gray-100 rounded-lg shadow-md p-4 mx-auto mt-16 mb-8">
            <div className="pt-6">
                <h2 className="text-3xl font-extralight mb-4 text-center">
                    {isRegister ? "Create Account": "Login"}
                </h2>
            </div>
            <hr className=" text-gray-200 mt-6 mb-1" />
            <p className="text-gray-600 text-lg font-light text-center">
                {isRegister ? "Looks like you are new here!" : "We are glad to see you again!" }
            </p>

            <div className="p-6">
                <div className="mb-4">
                    <label className="text-gray-600 text-sm ">Username</label>
                    <input
                        label="Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        type="text" 
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder='Enter your Username'
                        required />
                </div>
                <div className="mb-4">
                    <label className="text-gray-600 text-sm ">Password</label>
                    <input
                        label="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        type="password" 
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder='Enter your Password'
                        required />
                </div>
                { isRegister ? (<div className="mb-4">
                    <label className="text-gray-600 text-sm ">Confirm Password</label>
                    <input
                        label="Confirm Password" 
                        value={confirmpassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}  
                        type="password" 
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder='Enter your Password again'
                        required />
                </div>) : (" ")}
                {error && <p className= "text-red-500 text-sm mb-3" >{error}</p>}
                {message && <p className= "text-green-600 text-sm mb-3">{message}</p>}

                <button type='submit' className='w-full bg-blue-500 text-white py-2 rounded-md'>
                 {isRegister ? "Register": "Login"}</button>
                <div>
                    <p className='pt-4 text-center text-gray-600 text-sm'>
                        {isRegister ? "Already have an account?": "Don't have an account ? "}
                    <Link to="" onClick={ handleResgisterToggle}>{ isRegister ? "Login" : "Create Account" }</Link> </p>
                </div>

            </div>
        </form>
    );
};

export default LoginForm;