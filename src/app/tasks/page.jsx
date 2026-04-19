import { AddTask } from '@/components/AddTask';
import TaskCard from '@/components/TaskCard';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import React from 'react';

const TasksPage = async() => {
    const tasks = await getTasks()
    return (
        <div>
            <h2>Tasks: {tasks.length}</h2>
            <AddTask createATask = {createATask}></AddTask>
            <div className='grid grid-cols-3 gap-4 pt-8'>
                {
                    tasks.map(task=><TaskCard key={tasks.id} task={task}></TaskCard>)
                }
            </div>
        </div>
    );
};

export default TasksPage;