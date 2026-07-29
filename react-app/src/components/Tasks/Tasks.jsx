 import { useEffect, useState } from 'react'
import './Tasks.css'
import DeleteIcon from '../../icons/delete.svg'
import EditIcon from '../../icons/edit.svg'
import SaveIcon from '../../icons/save.svg'
import CheckboxTrueIcon from '../../icons/checkbox-true.svg'
import CheckboxFalseIcon from '../../icons/checkbox-false.svg'
import TaskCreatedIcon from '../../icons/taskCreated.svg'
import EditTaskModal from '../EditTaskModal/EditTaskModal'
 
 export default function Tasks(){
    const[task,setTask] = useState('')
    const [tasks, setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks 
            ? JSON.parse(savedTasks)
            : [];
    })
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [filter,setFilter] = useState('')
    const [notification, setNotification] = useState('')
    const [editingTask, setEditingTask] = useState(null)

    useEffect(()=> {
        localStorage.setItem('tasks', JSON.stringify(tasks))
        // console.log(tasks)
    }, [tasks])

    function handleChange(e){
        // console.log(e.target.value)
        setTask(e.target.value)
    }

    function addTask(){
        const newTask = {
            id: Date.now(),
            title: task,
            completed: false,
            description: ''
        }
        setTasks([...tasks, newTask])
        setTask('')
        setNotification('Задача создана')

        setTimeout(() => {
            setNotification('')
        }, 3000);
        
    }

    function checkTask(id){
        setTasks(prevTasks => 
                prevTasks.map(task => 
                    task.id === id 
                        ? {...task, completed: !task.completed}
                        : task
                )
        )

    }
    function deleteTask(id){                
        setTasks(prevTasks => 
            prevTasks.filter(task => task.id !== id)
        )
        setNotification('Задача удалена')
        setTimeout(() => {
            setNotification('')
        }, 3000);
    }

    function editTask(id){

        // setEditingTaskId(prevId => {
        //     if (prevId === id) {
        //         setNotification('Задача обновлена')
        //         setTimeout(() => {
        //             setNotification('')
        //         }, 3000);
        //         return null
        //     } else {
        //         return id
        //     } 
        // }
        // )

        const task = tasks.find(task => task.id === id)
        setEditingTask(task)

            
    }

    function closeModal(){
        setEditingTask(null)
        
    }

    function saveTask(id,title, description){
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id 
                    ? {
                        ...task,
                        title,
                        description
                    } 
                    : task
            )
        )
        setEditingTask(null)
        setNotification('Задача обновлена')
                setTimeout(() => {
                    setNotification('')
                }, 3000);
    }


    function changeTask(id, e){
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id 
                    ? {...task, title: e.target.value}
                    : task
            )
        )
    }

    const visibleTasks = tasks.filter(task => {
            if(filter === 'completed') {
                return task.completed
            }

            if (filter === 'active'){
                return !task.completed
            }

            return true;
        }
        
    )

    return (
        <div className='tasks'>
            <div>Задачи</div>
            <div className='add-task'>
                <input type="text" placeholder="Добавить новую задачу..." className="input-text" onChange={handleChange} value={task}/>
                <button className='add-task__button button task__active'
                        onClick={addTask}>
                        +
                </button>
            </div>
            <div className='buttons'>
                <button className='button task__active'
                    onClick={()=> setFilter('all')}>Все</button>
                <button className='button'
                    onClick={()=>setFilter('active')}>Активные</button>
                <button className='button'
                    onClick={()=> setFilter('completed')}>Выполненные</button>
            </div>
            
            {tasks.length !== 0 ? visibleTasks.map(task => {
                return <div className='taskrow' key={task.id}>

                            <label className='checkbox'>
                                <input type="checkbox" 
                                    checked={task.completed}
                                    onChange={()=>checkTask(task.id)}
                                />
                                {task.completed 
                                    ? <img src={CheckboxTrueIcon} alt="" />
                                    : <img src={CheckboxFalseIcon} alt="" /> 
                                }
                            </label>

                            <div className='task__text-dsecription'
                                 style={task.completed ? {color: 'lightgrey'} : {color: 'black'}}    
                            >
                                <div
                                    onChange={(e)=>changeTask(task.id, e)}
                                    className='task__text'
                                >
                                    {task.title}                                    
                                                                            
                                </div>
                                    
                                
                                {task.description && (
                                    <div className='task__description'>
                                        {task.description}
                                    </div>
                                )}
                            </div>    
                            

                            <button
                                onClick={()=>editTask(task.id)}
                                className='button edit-button'
                            >
                                <img src={EditIcon}/>
                            </button>

                            <button
                                onClick={()=>deleteTask(task.id)}
                                className='button delete-button'
                            >
                                <img src={DeleteIcon} alt="" />
                            </button>

                       </div>
            }) :
            <p>Нет задач</p>}

            {notification && (
                <div className='notification'>
                    <img src={TaskCreatedIcon} alt="" />
                    <div>{notification}</div>
                </div>
            )}

            {editingTask && (
                <EditTaskModal
                    task={editingTask}
                    onClose={closeModal}
                    onSave={saveTask}
                />
            )}

        </div>
    )
}