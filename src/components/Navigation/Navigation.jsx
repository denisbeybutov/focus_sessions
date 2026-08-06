import './Navigation.css'
import { useState, useEffect } from "react"
import TasksIcon from '../../icons/tasks.svg'
import FocusIcon from '../../icons/focus.svg'
import StatisticsIcon from '../../icons/statistics.svg'
import SettingsIcon from '../../icons/settings.svg'
import Tasks from '../Tasks/Tasks'
import Focus from '../Focus/Focus'
import Statistics from '../Statistics/Statistics'
import Settings from '../Settings/Settings'

// export const time = 7
// export const shortBreakTime = 3
// export const longBreakTime = 5
// export const countOfSessionBeforeLongBreak = 4

export default function Navigation(){

    const [settings, setSettings] = useState(()=>{
        const savedSettings = localStorage.getItem('settings')

        return savedSettings
            ? JSON.parse(savedSettings)
            : {
                time: 7,
                shortBreakTime: 3,
                longBreakTime: 5,
                countOfSessionBeforeLongBreak: 4,
                autoStartBreak: false,
                autoStartFocus: false,
            }
    })
    // const [autoStartBreak, setAutoStartBreak] = useState(false)
    // const [autoStartFocus, setAutoStartFocus] = useState(false)

    // const [shortBreakTime, setShortBreakTime] = useState(3)
    // const [longBreakTime, setLongBreakTime] = useState(5)
    // const [countOfSessionBeforeLongBreak, setCountOfSessionBeforeLongBreak] = useState(4)

    // const [time,setTime] = useState(()=>{
    //     const savedTime = localStorage.getItem('time')
    //     return savedTime 
    //         ? JSON.parse(savedTime)
    //         : 7
    // })

    useEffect(()=>{
        setTimeLeft(settings.time)
    },[settings.time])

    const [history, setHistory] = useState(()=> {
        const savedHistory = localStorage.getItem('history')
        return savedHistory
            ? JSON.parse(savedHistory)
            : []
    })

    const [selectedTaskId, setSelectedTaskId] = useState(null)
    const [timeLeft, setTimeLeft] = useState(settings.time)
    const [isRunning, setIsRunning] = useState(false)
    const [phase, setPhase] = useState('focus')


    
    const [activeTab, setActiveTab] = useState(4);
    const [tasks, setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks 
            ? JSON.parse(savedTasks)
            : [];
    })

    // что делать после завершения очередного таймера?
    function finishPhase (){
        // если закончилась фокус-сессия то
        if (phase === 'focus') {
            // определяем текущую задачу которая завершилась
            const selectedTask = tasks.find(
                task => task.id === selectedTaskId
            )
            
            // узнаем сколько сессий прошло вместе с текущей
            const nextSessionCount =
                (selectedTask?.sessionsCompleted ?? 0) + 1
    
            // фиксируем количество сессий в базе и записываем в историю
            completeSession(selectedTask)
            
            // определяем следующий перерыв - короткий или длинный
            if (nextSessionCount % countOfSessionBeforeLongBreak === 0) {
                setPhase('longBreak')
                setTimeLeft(longBreakTime)
            } else {
                setPhase('shortBreak')
                setTimeLeft(shortBreakTime)
            }

            // автостарт перерыва
            if(autoStartBreak) {
                setIsRunning(true)
            } else {
                setIsRunning(false)
            }
    
            return
        }

        // закончился котороткий перерыв
        if(phase ==='shortBreak'){
            setPhase('focus')
            setTimeLeft(time)

            // автостарт фокус-сессии
            if(autoStartFocus){
                setIsRunning(true)
            } else {
                setIsRunning(false)
            }
            return
        }

        // закончился длинный перерыва
        if(phase ==='longBreak'){
            setPhase('focus')
            setTimeLeft(time)

            // автостарт фокус-сессии
            if(autoStartFocus){
                setIsRunning(true)
            } else {
                setIsRunning(false)
            }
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
                phase={phase}
                settings={settings}

                />}
            {activeTab === 3 && <Statistics tasks={tasks} history={history}/>}
            {activeTab === 4 && <Settings 
                settings={settings}
                setSettings={setSettings}
                // time={time} setTime={setTime}
                // shortBreakTime={shortBreakTime}
                // setShortBreakTime={setShortBreakTime}
                // longBreakTime={longBreakTime}
                // setLongBreakTime={setLongBreakTime}
                // countOfSessionBeforeLongBreak={countOfSessionBeforeLongBreak}
                // setCountOfSessionBeforeLongBreak={setCountOfSessionBeforeLongBreak}
                // autoStartBreak={autoStartBreak}
                // setAutoStartBreak={setAutoStartBreak}
                // autoStartFocus={autoStartFocus}
                // setAutoStartFocus={setAutoStartFocus}
            />}
        </div>
    )
}