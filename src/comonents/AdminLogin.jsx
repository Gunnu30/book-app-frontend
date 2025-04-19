import React from 'react'
import { Link ,useNavigate } from 'react-router-dom'
import {useForm } from 'react-hook-form'
import axios from 'axios'
import getBaseUrl from '../utils/baseUrl';
const AdminLogin = () => {
    const [message, setMessage] = React.useState("")
    const navigate = useNavigate()
    const {
            register,
            handleSubmit,
            watch,
            formState: { errors },
          } = useForm()
          const onSubmit = async (data) => {
            console.log(data);
            try {
                const response = await axios.post(`${getBaseUrl()}/api/auth/admin`, data, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const auth = response.data;
                if(auth.token) {
                    localStorage.setItem("token", auth.token)
                    setTimeout(() => {
                        localStorage.removeItem("token");
                        alert("Token has been expired. Please login again.");
                        navigate('/admin');
                    }, 3600000); // 1 hour in milliseconds
                }
                alert("Admin Login successful")
                navigate('/dashboard');
            } catch (error) {
             setMessage("User not found. Please check your email.");    
             console.error("Login Error: ", error);
            }
          };
  return (
    <div className='h-[calc(100vh-120px)] flex justify-center items-center '>
        <div className='w-full max-w-sm mx-auto bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4'>
            <h2 className='text-xl font-semibold mb-4'>Admin Dashboard Login</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor="username">Username</label>
                    <input 
                    {...register("username", { required: true })} 
                    type="text" name="username" id="username" placeholder='Username'
                    className='shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow'
                    />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor="password">Password</label>
                    <input 
                    {...register("password", { required: true })} 
                    type="password" name="password" id="password" placeholder='Password'
                    className='shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow'
                    />
                </div>
                {
                    message && <p className='text-red-500 text-xs italic mb-3'>{message}</p>
                }
                <div className='w-full '>
                    <button type='submit' className='w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded focus:outline-none'>Login </button>
                </div>
            </form>
            <p className='align-baseline font-medium mt-4 text-sm'>Haven't an account? Please <Link to="/register" className='text-blue-500 hover:text-blue-700'>Register</Link></p>
            <p className='mt-5 text-center text-gray-500 text-xs'>©2025 Book Store. All rights reserved.</p>
        </div>
    </div>
  )
}

export default AdminLogin