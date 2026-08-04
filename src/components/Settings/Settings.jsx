
import './Settings.css'
import PrimitiveButton from '../../icons/PrimitiveButton.svg'
import { useState } from 'react'
import TaskCreatedIcon from '../../icons/taskCreated.svg'

export default function Settings({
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
        setTime(Number(e.target.value))
        saveSettings()
    }

    function changeShortBreak(e){
        setShortBreakTime(Number(e.target.value))
        saveSettings()
    }

    function changeLongBreak(e){
        setLongBreakTime(Number(e.target.value))
        saveSettings()
    }

    function changeCountOfSession(e){
        setCountOfSessionBeforeLongBreak(Number(e.target.value))
        saveSettings()
    }

    function changeAutoStartBreak(e){
        setAutoStartBreak(e.target.checked)
        saveSettings()
    }

    function changeAutoStartFocus(e){
        setAutoStartFocus(e.target.checked)
        saveSettings()
    }
    return (
        <div className='settings'>
            <div>Настройки</div>
            <div>Длительность (секунды sec)</div>
            
            <div className="duration">
                <div>
                    <div>Фокус</div>
                    <input type="number" value={time} onChange={changeTime}/>
                </div>
                <div>
                    <div>Перерыв</div>
                    <input type="number" value={shortBreakTime} onChange={changeShortBreak}/>
                </div>
                <div>
                    <div>Длинный</div>
                    <input type="number" value={longBreakTime} onChange={changeLongBreak}/>
                </div>
            </div>

            <div className='count-of-session'>
                <div>Сессий до длинного перерыва</div>
                <input type="number" value={countOfSessionBeforeLongBreak} onChange={changeCountOfSession}/>
            </div>

            <div>Автоматизация</div>
            <div className='automatization'>
                <div>Автостарт перерыва</div>
                {/* <img src={PrimitiveButton} alt="" /> */}
                <input type="checkbox"
                    checked={autoStartBreak}
                    onChange={changeAutoStartBreak} />
                
            </div>
            <div className='automatization'>
                <div>Автостарт фокус-сессии</div>
                {/* <img src={PrimitiveButton} alt="" /> */}
                <input type="checkbox"
                    checked={autoStartFocus}
                    onChange={changeAutoStartFocus} />
                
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