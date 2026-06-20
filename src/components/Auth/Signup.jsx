import React, { useState } from 'react'

const Signup = (probs) => {
    const [firstName, setFirstName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('employee');

    const submithandle = (e) => {
        e.preventDefault();
        probs.handleSignup({ firstName, email, password, role });
    }

  return (
    <div className='flex bg-black items-center justify-center h-screen'>
        <div className='border-4 border-red-600 p-10 bg-black rounded-lg shadow-2xl'>
            <form
            onSubmit={submithandle}
            className='flex flex-col items-center justify-center'>
                <input
                  value={firstName}
                  onChange={(e)=>{
                    setFirstName(e.target.value)
                  }}
                  className='border-2 border-red-600 rounded-full m-1 p-2 px-4 placeholder:text-gray-400 bg-black text-white outline-none'
                  type="text"
                  placeholder='Enter Name'
                  required
                />
                <input
                  value={email}
                  onChange={(e)=>{
                    setEmail(e.target.value)
                  }}
                  className='border-2 border-red-600 rounded-full m-1 p-2 px-4 placeholder:text-gray-400 bg-black text-white outline-none'
                  type="email"
                  placeholder='Enter Email'
                  required
                />
                <input
                  value={password}
                  onChange={(e)=>{
                    setPassword(e.target.value)
                  }}
                  className='border-2 border-red-600 rounded-full m-1 p-2 px-4 placeholder:text-gray-400 bg-black text-white outline-none'
                  type="password"
                  placeholder='Enter Password'
                  required
                />

                <div className='flex gap-4 m-2 text-white'>
                    <label className='flex items-center gap-1 cursor-pointer'>
                        <input
                          type="radio"
                          name="role"
                          value="employee"
                          checked={role === 'employee'}
                          onChange={() => setRole('employee')}
                        />
                        Employee
                    </label>
                    <label className='flex items-center gap-1 cursor-pointer'>
                        <input
                          type="radio"
                          name="role"
                          value="admin"
                          checked={role === 'admin'}
                          onChange={() => setRole('admin')}
                        />
                        Recruiter / Admin
                    </label>
                </div>

                <button className='bg-red-600 text-white font-bold px-8 py-2 border-2 border-red-700 rounded-full m-3 hover:bg-red-700 transition-colors'>
                  Sign Up
                </button>

                <p className='text-gray-400 text-sm'>
                    Already have an account?{' '}
                    <span
                      onClick={probs.goToLogin}
                      className='text-red-500 cursor-pointer hover:underline'
                    >
                        Log In
                    </span>
                </p>
            </form>
        </div>
    </div>
  )
}

export default Signup