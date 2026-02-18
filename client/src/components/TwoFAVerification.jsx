import React, { useState } from 'react';
import { verify2FA, reset2FA } from '../service/authApi';

const TwoFAVerification = ({onVerifySuccess, onResetSuccess}) => {
    const [otp, setOtp]= useState("");
    const [error, setError] = useState("");
    const handleTokenVerification = async (e) => {
        e.preventDefault();
        try {
            const {data} = await verify2FA(otp);
            onVerifySuccess(data);
        }catch(error){
            setOtp("");
            console.log(" The err is: ", error.message);
            setError("Invalid OTP, please try again");
        }
    };
    const handleReset = async() => {
        try {
            const {data} = await reset2FA();
            onResetSuccess(data);
        }catch(error){
            console.log("Error is :", error.message);
            setError(error.message);
        }
    };

    return (
        <form onSubmit={handleTokenVerification} 
              className="inline-block bg-gray-100 rounded-lg shadow-md p-6 w-80 mt-16 mb-20 ">
            <div className="pt-6">
                <h2 className="text-3xl font-extralight mb-4 text-center">
                    Validate OTP
                </h2>
            </div>
            <hr className=" text-gray-200 mt-6 mb-6" />
            <p className="text-gray-600 text-lg font-light text-center">
                Please enter the 6-digit code from your authenticator app to verify your identity.
            </p>

            <div className="p-6">
                <div className="mb-4">
                    <label className="text-gray-600 text-sm "></label>
                    <input
                        label="OPT" 
                        value={otp} 
                        onChange={(e) => setOtp(e.target.value)} 
                        type="text" 
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder='Enter your TOPT'
                        required />
                </div>
            
                {error && <p className= "text-red-500 text-sm mb-3" >{error}</p>}
                
                <button type='submit' className='w-full bg-blue-500 text-white py-2 rounded-md mb-3'>
                 Verify OTP</button>
                 <button type='button' className='w-full bg-slate-500 text-white py-2 rounded-md'
                 onClick={handleReset}>
                 Reset 2FA</button>
            </div>
        </form>
    );
};

export default TwoFAVerification;