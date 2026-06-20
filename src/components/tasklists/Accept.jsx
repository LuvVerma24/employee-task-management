import React from 'react'

const Accept = ({data, onComplete, onFail}) => {
    return (
        <div className='p-5 flex-shrink-0 h-full w-[300px] bg-yellow-600 rounded-xl overflow-y-auto'>
            {/* CHANGE 3: Fixed 'align-center' to 'items-center' */}
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded-sm text-black text-sm font-medium'>{data.category}</h3>
                <h4 className='text-sm font-medium'>{data.taskDate}</h4>
            </div>

            <div className='mt-5 flex flex-col justify-center'>
                <h2 className='text-2xl font-bold'>{data.taskTitle}</h2>
                {/* Made text slightly smaller with text-sm to fit better */}
                <p className='text-sm mt-2'>
                    {data.taskDescription}
                </p>
            </div>
            <div className='flex justify-between items-center w-full mt-4'>
                <button onClick={onComplete} className='bg-green-500 hover:bg-green-600 py-1 px-3 rounded text-sm text-white transition-colors'>
                    Completed
                </button>
                <button onClick={onFail} className='bg-red-500 hover:bg-red-600 py-1 px-3 rounded text-sm text-white transition-colors'>
                    Failed
                </button>
            </div>
        </div>
    )
}

export default Accept