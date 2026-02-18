import React, {useState } from 'react';
import { useEffect } from 'react';
import {setup2FA} from '../service/authApi';

const TwoFASetup = ({onSetupComplete}) => {
    const [response, setResponse] = useState({});
    const [message, setMessage] = useState("");

    const fetchQRCode = async() => {
        const {data} = await setup2FA();
        console.log(data);
        setResponse(data);
    };

    useEffect(() => {
        fetchQRCode();
    }, []);
    
    const copyClipBoard = async() => {
        await navigator.clipboard.writeText(response.secret);
        setMessage("Secret copied to clipboard!");
    };
    return (
        <div 
              className="inline-block bg-gray-100 rounded-lg shadow-md p-4 w-80 mt-4 mb-3">
            <div className="pt-6">
                <h2 className="text-3xl font-extralight mb-4 text-center">
                    Turn on 2FA verification
                </h2>
            </div>
            <hr className=" text-gray-200 mt-6 mb-6" />
            <p className="text-gray-600 text-lg font-light text-center pr-6 pl-6">
                Scan the QR code below with your authenticator app
            </p>
            <div className='p-6'>
                <div className="flex justify-center ">
                    {response.qrCode ? (<img src={response.qrCode} alt="QR Code" className=" mb-4 w-24 border rounded-md" />) : ("")}
                    
                </div>
                <div className='flex items-center mt-3  mb-3'>
                    <div className='border-t border-1 border-gray-200 flex-grow'> </div>
                    <div className='text-gray-600 font-light text-sm pr-2 pl-2'>QR enter the code manually
                    </div>
                    <div className='border-t border-1 border-gray-200 flex-grow'> </div>
                </div>
                <div className='mb-6'>
                    {message && <p className='text-green-500 text-sm mb-3'>{message}</p>}
                    <input 
                        readOnly 
                        defaultValue="" 
                        value= {response.secret} 
                        className="w-full border border-gray-300 rounded-md text-xs text-gray-600 p-4" 
                        onClick={copyClipBoard}/>
                </div>
                <button onClick={onSetupComplete} className='w-full bg-blue-500 text-white py-2 rounded-md'>Continue to Verification</button>
            </div>
        </div>
    );
};

export default TwoFASetup;