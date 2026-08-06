
import './Settings.css'
import toggleOn from '../../icons/toggleOn.svg'
import toggleOff from '../../icons/toggleOff.svg'
import { useEffect, useState } from 'react'
import TaskCreatedIcon from '../../icons/taskCreated.svg'

export default function Settings({
    settings,
    setSettings,
    time,
    setTime,
    shortBreakTime,
    setShortBreakTime,
    longBreakTime,
    setLongBreakTime, 
    countOfSessionBeforeLongBreak, 
    setCountOfSessionBeforeLongBreak,
    autoStartBreak,
    setAutoStartBreak,
    autoStartFocus,
    setAutoStartFocus
 }){

    const [notification,setNotification] = useState(null)

    function saveSettings(){
        setNotification('Настройки сохранены')
                setTimeout(() => {
                    setNotification('')
                }, 3000);
    }

    function changeTime(e){
        setSettings(prev => ({
            ...prev,
            time: Number(e.target.value)
        }))        
        saveSettings()
    }

    

    function changeShortBreak(e){
        setSettings(prev => ({
            ...prev,
            shortBreakTime: Number(e.target.value)
        }))
        
        saveSettings()
    }

    function changeLongBreak(e){
        setSettings(prev => ({
            ...prev,
            longBreakTime: Number(e.target.value)
        }))
        
        saveSettings()
    }

    function changeCountOfSession(e){
        setSettings(prev => ({
            ...prev,
            countOfSessionBeforeLongBreak: Number(e.target.value)
        }))
        
        saveSettings()
    }

    function changeAutoStartBreak(){      
        setSettings(prev => ({
            ...prev,
            autoStartBreak: !prev.autoStartBreak
        }))  
        
        saveSettings()
        
    }

    function changeAutoStartFocus(){
        setSettings(prev => ({
            ...prev,
            autoStartFocus: !prev.autoStartFocus
        }))  
        
        saveSettings()
    }

    useEffect(()=>{
        localStorage.setItem('settings', JSON.stringify(settings))
    }, [settings])


    return (
        <div className='settings'>
            <div>Настройки</div>
            <div>Длительность (секунды)</div>
            
            <div className="duration">
                <div>
                    <div>Фокус</div>
                    <input className='duration__time' type="number" value={settings.time} onChange={changeTime}/>
                </div>
                <div>
                    <div>Перерыв</div>
                    <input className='duration__short-break' type="number" value={settings.shortBreakTime} onChange={changeShortBreak}/>
                </div>
                <div>
                    <div>Длинный</div>
                    <input className='duration__long-break' type="number" value={settings.longBreakTime} onChange={changeLongBreak}/>
                </div>
            </div>

            <div className='count-of-session'>
                <div>Сессий до длинного перерыва</div>
                <input className='count-of-session__input' type="number" value={settings.countOfSessionBeforeLongBreak} onChange={changeCountOfSession}/>
            </div>

            <div>Автоматизация</div>
            <div className='automatization count-of-session'>
                <div>Автостарт перерыва</div>
                <img
                    src={settings.autoStartBreak ? toggleOn : toggleOff}
                    alt="переключатель"
                    onClick={changeAutoStartBreak}
                    className='toggle'/>
                
            </div>
            <div className='automatization count-of-session'>
                <div>Автостарт фокус-сессии</div>
                <img
                    src={settings.autoStartFocus ? toggleOn : toggleOff}
                    alt="переключатель"
                    onClick={changeAutoStartFocus}
                    className='toggle'/>
              
                
            </div>

            {notification && (
                            <div className='notification'>
                                <img src={TaskCreatedIcon} alt="" />
                                <div>{notification}</div>
                            </div>
                        )}
            
        </div>
    )
}