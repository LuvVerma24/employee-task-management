import React from 'react'

const TasksM = ({logData}) => {
  return (
    <div className='flex mt-5 justify-between gap-5 srceen'>
        <div className='rounded-xl bg-red-600  h-35 w-[40%] justify-center align-center '>
            <h1 className='text-2xl p-3 justify-center align-center'>{logData?.taskCounts.newTask}</h1>
            <br />
            <p className='text-3xl p-3 justify-center align-center'>New Task</p>
        </div>
        <div className='rounded-xl bg-green-600  h-35 w-[40%] justify-center align-center '>
            <h1 className='text-2xl p-3 justify-center align-center'>{logData?.taskCounts.completed}</h1>
            <br />
            <p className='text-3xl p-3 justify-center align-center'>Completed</p>
        </div>
        <div className='rounded-xl bg-blue-600  h-35 w-[40%] justify-center align-center '>
            <h1 className='text-2xl p-3 justify-center align-center'>{logData?.taskCounts.failed}</h1>
            <br />
            <p className='text-3xl p-3 justify-center align-center'>Failed</p>
        </div>
        <div className='rounded-xl bg-yellow-600  h-35 w-[40%] justify-center align-center '>
            <h1 className='text-2xl p-3 justify-center align-center'>{logData?.taskCounts.active}</h1>
            <br />
            <p className='text-3xl p-3 justify-center align-center'>Accepted</p>
        </div>
    </div>
  )
}

export default TasksM