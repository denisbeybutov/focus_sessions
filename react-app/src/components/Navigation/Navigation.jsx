import './Navigation.css'
import { useState, useEffect } from "react"
import TasksIcon from '../../icons/tasks.svg'
import FocusIcon from '../../icons/focus.svg'
import StatisticsIcon from '../../icons/statistics.svg'
import SettingsIcon from '../../icons/settings.svg'
import Tasks from '../Tasks/Tasks'
import Focus from '../Focus/Focus'
import Statistics from '../Statistics/Statistics'

export const time = 7
export const shortBreakTime = 3
export const longBreakTime = 5

export default function Navigation(){
    const [history, setHistory] = useState(()=> {
        const savedHistory = localStorage.getItem('history')
        return savedHistory
            ? JSON.parse(savedHistory)
            : []
    })

    const [selectedTaskId, setSelectedTaskId] = useState(null)
    const [timeLeft, setTimeLeft] = useState(time)
    const [isRunning, setIsRunning] = useState(false)
    const [phase, setPhase] = useState('focus')


    
    const [activeTab, setActiveTab] = useState(3);
    const [tasks, setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks 
            ? JSON.parse(savedTasks)
            : [];
    })

    function finishPhase (){
        if (phase === 'focus') {
            const selectedTask = tasks.find(
                task => task.id === selectedTaskId
            )
    
            const nextSessionCount =
                (selectedTask?.sessionsCompleted ?? 0) + 1
    
            completeSession(selectedTask)
    
            if (nextSessionCount % 4 === 0) {
                setPhase('longBreak')
                setTimeLeft(longBreakTime)
            } else {
                setPhase('shortBreak')
                setTimeLeft(shortBreakTime)
            }
    
            return
        }

        if(phase ==='shortBreak'){
            setPhase('focus')
            setTimeLeft(time)
            return
        }

        if(phase ==='longBreak'){
            setPhase('focus')
            setTimeLeft(time)
        }
    }
    useEffect(()=>{
        if(!isRunning) return;

        const timer = setInterval(() => {
            setTimeLeft(prevTimer => {
                if(prevTimer <= 1) {
                    
                    
                    
                    return 0;
                }
                
                return prevTimer -1
            })
        }, 1000);

        return ()=>{
            clearInterval(timer)
        }

    },[isRunning])

    useEffect(() => {
        if (timeLeft !== 0 || !isRunning) return 
         
            finishPhase()
        
    }, [timeLeft, isRunning])

    function completeSession(selectedTask){
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === selectedTaskId
                    ? {
                        ...task,
                        sessionsCompleted: task.sessionsCompleted + 1
                    }
                    : task
            )
        )

        setHistory(prevHistory => [
            ...prevHistory,
            {
                id: Date.now(),
                taskId: selectedTask.id,
                taskTitle: selectedTask.title,
                finishedTime: new Date().toISOString(),
                duration: time,
                type: 'focus'
            }
        ]

        )
    }

    useEffect(()=> {
        localStorage.setItem('tasks', JSON.stringify(tasks))
        // console.log(tasks)
    }, [tasks])

    useEffect(()=>{
        localStorage.setItem('history', JSON.stringify(history))
    },[history])

    function handleClick(e){
        const tab = e.target.closest('[data-tab]');
        if(tab) setActiveTab(Number(tab.dataset.tab));
    }

    return (
        <div className='wrapper'>
            <p className='header'>Фокус-сессии</p>
            <ul className="tabs__list" onClick={handleClick}>
                <li className={activeTab === 1 ? 'tabs__item active' : 'tabs__item'} data-tab='1'>
                    <img className='icon' src={TasksIcon} alt="" />
                </li>
                <li className={activeTab === 2 ? 'tabs__item active' : 'tabs__item'}  data-tab='2'>
                    <img className='icon' src={FocusIcon} alt="" />
                </li>
                <li className={activeTab === 3 ? 'tabs__item active' : 'tabs__item'}  data-tab='3'>
                    <img className='icon' src={StatisticsIcon} alt="" />
                </li>
                <li className={activeTab === 4 ? 'tabs__item active' : 'tabs__item'}  data-tab='4'>
                <img className='icon' src={SettingsIcon} alt="" />
                </li>
            </ul>

            {activeTab === 1 && <Tasks tasks={tasks} setTasks={setTasks}/>}
            {activeTab === 2 && <Focus tasks={tasks} setTasks={setTasks}
                timeLeft={timeLeft}
                setTimeLeft={setTimeLeft}
                isRunning={isRunning}
                setIsRunning={setIsRunning}
                selectedTaskId={selectedTaskId}
                setSelectedTaskId={setSelectedTaskId}
                phase={phase}/>}
            {activeTab === 3 && <Statistics tasks={tasks} history={history}/>}
        </div>
    )
}