import React, { useState } from 'react'

const Login = (probs) => {
    const [email,setemail] = useState('');
    const [password,setpassword] = useState('');

    const submithandle=(e)=>{
        e.preventDefault();
        probs.handleLogin(email,password);
    }
    
  return (
    <div className='flex bg-black items-center justify-center h-screen'>
        <div className='border-4 border-red-600 p-10 bg-black rounded-lg shadow-2xl'>
            <form 
            onSubmit={submithandle}
            className='flex flex-col items-center justify-center'>
                <input 
                  onChange={(e)=>{
                    setemail(e.target.value)
                  }}
                  className='border-2 border-red-600 rounded-full m-1 p-2 px-4 placeholder:text-gray-400 bg-black text-white outline-none' 
                  type="email" 
                  placeholder='Enter Email'
                />
                <input 
                  onChange={(e)=>{
                    setpassword(e.target.value)
                  }}
                  className='border-2 border-red-600 rounded-full m-1 p-2 px-4 placeholder:text-gray-400 bg-black text-white outline-none' 
                  type="password" 
                  placeholder='Enter Password'
                />
                <button className='bg-red-600 text-white font-bold px-8 py-2 border-2 border-red-700 rounded-full m-3 hover:bg-red-700 transition-colors'>
                  Log In
                </button>
                <p className='text-gray-400 text-sm'>
                    New here?{' '}
                    <span
                      onClick={probs.goToSignup}
                      className='text-red-500 cursor-pointer hover:underline'
                    >
                        Sign Up
                    </span>
                </p>
            </form>
        </div>
    </div>
  )
}

export default Login