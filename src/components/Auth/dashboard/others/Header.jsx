import React from 'react'

const Header = ({logData}) => {
  const logOut=()=>{
    localStorage.removeItem('WhoLogged');
    localStorage.removeItem('itsData');
    window.location.reload();
  }
  const name=logData?logData.firstName:"Admin";
  return (
    <div className='p-10 bg-[#1c1c1c]'>
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium text-white'>
                Hello <br /> <span className='text-3xl font-semibold'>{name} ✌️</span>
            </h1>
            <button onClick={logOut} className='bg-red-600 text-white px-5 py-2 rounded-sm text-lg font-medium hover:bg-red-700 transition-colors'>
                Log Out
            </button>
        </div>
    </div>
  )
}

export default Header