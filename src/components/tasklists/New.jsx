import React from 'react'

const New = ({data, onAccept}) => {
  return (
    <div className='p-5 flex-shrink-0 h-full w-[300px] bg-yellow-600 rounded-xl overflow-y-auto'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1 rounded-sm text-black text-sm font-medium'>{data.category}</h3>
            <h4 className='text-sm font-medium'>{data.taskDate}</h4>
        </div>

        <div className='mt-5 flex flex-col justify-center'>
            <h2 className='text-2xl font-bold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
               {data.taskDescription}
            </p>
        </div>
        
        {/* NEW TASK BUTTON DIV */}
        <div className='mt-4'>
            <button onClick={onAccept} className='bg-blue-500 hover:bg-blue-600 w-full py-2 rounded text-sm text-white transition-colors'>
                Accept Task
            </button>
        </div>
    </div>
  )
}

export default New