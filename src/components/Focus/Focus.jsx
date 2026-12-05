import { useEffect, useState } from 'react'
import './Focus.css'
import playIcon from '../../icons/play.svg'
import resetIcon from '../../icons/reset.svg'
import pauseIcon from '../../icons/pause.svg'



export default function Focus({tasks, setTasks, timeLeft, setTimeLeft, isRunning, setIsRunning, selectedTaskId, setSelectedTaskId, phase, settings}){
    

    function handleTaskChange(e){
        setSelectedTaskId(Number(e.target.value))
        setTimeLeft(settings.time)
    }

    const selectedTask = tasks.find(
        task => task.id === selectedTaskId
    )

    function timerReset(){
        setIsRunning(false)
        setTimeLeft(settings.time)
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
                    <div className='selected__description'>Описание: {selectedTask.description}</div>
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
                    className='button black-button focus__start'
                >
                    {isRunning 
                        ? (
                            <div className='focus__start-text'>
                                <img src={pauseIcon}/> Пауза
                            </div>
                        )
                        : (
                        <div className='focus__start-text'>
                             <img src={playIcon} alt="" /> Старт
                        </div>    
                    )}
                </button>
                <button
                    onClick={timerReset}
                    className='button focus__reset'
                >
                    <img src={resetIcon}/>
                </button>
            </div>
            <div className='sessions-end'>Сессий завершено: {selectedTask?.sessionsCompleted || 0}</div>
        </div>
    )
}