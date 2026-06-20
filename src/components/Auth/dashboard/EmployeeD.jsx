import React from 'react'
import Header from '../dashboard/others/Header'
import TasksM from '../dashboard/others/TasksM'
import TasksL from '../dashboard/others/TasksL'
const EmployeeD = ({logData, updateTaskStatus}) => {
  return (
    <div className='bg-[#1C1C1C] p-5 h-screen'>
        <Header logData={logData} />
        <TasksM logData={logData}/>
        <TasksL logData={logData} updateTaskStatus={updateTaskStatus}/>
    </div>
  )
}

export default EmployeeD