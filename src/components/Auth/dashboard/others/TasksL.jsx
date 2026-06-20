import React from 'react'
import Accept from '../../../tasklists/Accept'
import New from '../../../tasklists/New'
import Complete from '../../../tasklists/Complete'
import Failed from '../../../tasklists/Failed'

const TasksL = ({logData, updateTaskStatus}) => {
  return (
    <div id='tasklist' className='flex justify-start items-center gap-5 flex-nowrap overflow-x-auto mt-5 w-full h-[50%] px-3 py-3'>
        {
            logData?.tasks?.map((task, index) => {
                // FIX 3: 'task' is the individual task, so we just ask for task.newTask, etc.
                // NOTE: We check newTask first, because in your data, new tasks are ALSO active=true.
                if(task.newTask){
                    return <New key={index} data={task} onAccept={() => updateTaskStatus(index, 'active')} />
                }
                if(task.active){
                    return <Accept key={index} data={task} onComplete={() => updateTaskStatus(index, 'completed')} onFail={() => updateTaskStatus(index, 'failed')} />
                }
                if(task.completed){
                    return <Complete key={index} data={task} />
                }
                if(task.failed){
                    return <Failed key={index} data={task} />
                }
            })
        }
    </div>
  )
}

export default TasksL