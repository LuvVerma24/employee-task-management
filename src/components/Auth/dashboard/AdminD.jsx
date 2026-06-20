import React from 'react'
import Header from './others/Header.jsx'
import CreateT from './others/CreateT.jsx'
import AllTask from './others/AllTask.jsx'
const AdminD = ({data, onTaskCreated}) => {
  return (
    <div className='min-h-screen w-full p-7 bg-black'>
        <Header logData=''/>
        <CreateT onTaskCreated={onTaskCreated} />
        <AllTask className='xyz' data={data}/>
    </div>
  )
}

export default AdminD