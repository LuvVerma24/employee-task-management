import React from 'react'
import { useState } from 'react'
const CreateTask = ({ onTaskCreated }) => {
  const [taskTitle, settaskTitle] = useState('')
  const [taskDate, settaskDate] = useState('')
  const [taskAssignto, settaskAssignto] = useState('')
  const [taskCategory, settaskCategory] = useState('')
  const [taskDescription, settaskDescription] = useState('')

  const submitHandler = (e) => {
    e.preventDefault();
    
    const newTask = { 
      taskTitle, 
      taskDescription, 
      taskDate, 
      category: taskCategory, 
      active: false, 
      newTask: true, 
      failed: false, 
      completed: false 
    };
    
    // Added '|| []' just in case localStorage is completely empty on the first load!
    const data = JSON.parse(localStorage.getItem('employees')) || [];
    
    data.forEach(function(elem) {
      if (taskAssignto === elem.firstName){
        const x=elem.taskCounts.newTask;
        elem.taskCounts.newTask=x+1;
        elem.tasks.push(newTask); 
        console.log("Updated employee:", elem);
      }
    });  
    localStorage.setItem('employees', JSON.stringify(data));

    // Let the parent (App) know so the admin/employee views re-render with fresh data.
    if (onTaskCreated) onTaskCreated();

    settaskTitle('');
    settaskCategory('');
    settaskAssignto('');
    settaskDate('');
    settaskDescription('');
  };

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                    <input 
                      value={taskTitle}
                      onChange={(e) => settaskTitle(e.target.value)}
                      className='text-sm py-1 px-2 w-[80%] rounded outline-none bg-transparent border-[1px] text-white border-gray-400 mb-4' 
                      type="text" 
                      placeholder='Enter The Title' 
                    />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                    <input 
                      value={taskDate}
                      onChange={(e) => settaskDate(e.target.value)}
                      className='text-sm py-1 px-2 w-[80%] rounded outline-none bg-transparent border-[1px] text-white border-gray-400 mb-4' 
                      type="date" 
                    />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                    <input 
                      value={taskAssignto}
                      onChange={(e) => settaskAssignto(e.target.value)}
                      className='text-sm py-1 px-2 w-[80%] rounded outline-none bg-transparent border-[1px] text-white border-gray-400 mb-4' 
                      type="text" 
                      placeholder='employee name' 
                    />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                    <input 
                      value={taskCategory}
                      onChange={(e) => settaskCategory(e.target.value)}
                      className='text-sm py-1 px-2 w-[80%] rounded outline-none bg-transparent border-[1px] text-white border-gray-400 mb-4' 
                      type="text" 
                      placeholder='design, dev, etc' 
                    />
                </div>
            </div>

            <div className='w-2/5 flex flex-col items-start'>
                <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                <textarea 
                  value={taskDescription}
                  onChange={(e) => settaskDescription(e.target.value)}
                  className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] text-white border-gray-400' 
                  cols="30" 
                  rows="10"
                ></textarea>
                <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
            </div>
        </form>
    </div>
  )
}

export default CreateTask