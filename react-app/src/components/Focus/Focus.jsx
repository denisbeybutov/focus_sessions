import { useEffect, useState } from 'react'
import './Focus.css'
import { time } from '../Navigation/Navigation';


export default function Focus({tasks, setTasks, timeLeft, setTimeLeft, isRunning, setIsRunning, selectedTaskId, setSelectedTaskId, phase}){
    

    function handleTaskChange(e){
        setSelectedTaskId(Number(e.target.value))
        setTimeLeft(time)
    }

    const selectedTask = tasks.find(
        task => task.id === selectedTaskId
    )

    function timerReset(){
        setIsRunning(false)
        setTimeLeft(time)
    }

    function normalizeTimer(seconds){
        const sec = seconds % 60
        const min = Math.floor(seconds / 60)
        return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
    }

    return (
        <div className="focus">
            <div>Фокус-сессия</div>
            
            <select 
                value={selectedTaskId ?? ''}
                onChange={handleTaskChange}
                disabled={isRunning}
                className='focus__select'
            >
                <option value=''>
                    Выберите задачу
                </option>
                
                {tasks.map(task =>
                    <option key={task.id} value={task.id}>
                        {task.title}
                        
                    </option>
                )}
            </select>

            {selectedTask && (
                <>
                    <div>Текущая задача: {selectedTask.title}</div>
                    <div>Описание: {selectedTask.description}</div>
                </>
            )}
            
            {isRunning && (
                <div>
                    {phase === 'focus' && 'Идет работа'}
                    {phase === 'shortBreak' && 'Короткий перерыв'}
                    {phase === 'longBreak' && 'Длинный перерыв'}
                </div>
            )}
            <div className='focus__timer'>{normalizeTimer(timeLeft)}</div>
            <div className='focus__buttons'>
                <button
                    onClick={()=>setIsRunning(prev => !prev)}
                    disabled={!selectedTaskId}
                    className='button'
                >
                    {isRunning ? 'Пауза' : 'Старт'}
                </button>
                <button
                    onClick={timerReset}
                    className='button'
                >
                    Сброс
                </button>
            </div>
            <div>Сессий завершено: {selectedTask?.sessionsCompleted}</div>
        </div>
    )
}