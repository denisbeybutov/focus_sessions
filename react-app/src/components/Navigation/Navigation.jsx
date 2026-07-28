import './Navigation.css'
import { useState } from "react"
import TasksIcon from '../../icons/tasks.svg'
import FocusIcon from '../../icons/focus.svg'
import StatisticsIcon from '../../icons/statistics.svg'
import SettingsIcon from '../../icons/settings.svg'
import Tasks from '../Tasks/Tasks'

export default function Navigation(){
    const [activeTab, setActiveTab] = useState(1);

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

            {activeTab === 1 && <Tasks/>}

        </div>
    )
}