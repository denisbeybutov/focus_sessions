import './Statistics.css'

export default function Statistics({tasks, history}){
    console.log(history)
    const completed = tasks.reduce((acc,task)=> acc + task.completed, 0)
    const active = tasks.reduce((acc,task)=> acc + !task.completed, 0)
    const allSessions = tasks.reduce((acc,task) => acc + task.sessionsCompleted, 0)
    const today = () => {
        const now = new Date();
    
        return history.filter(item => {
            const date = new Date(item.finishedTime);
    
            return (
                date.getDate() === now.getDate() &&
                date.getMonth() === now.getMonth() &&
                date.getFullYear() === now.getFullYear()
            );
        }).length;
    }

    return (
        <div className='statistics'>
            <div className="statistics__header">Статистика</div>
            <ul className="statistic__list">
                <li className="statistic__item">
                    <div className='statistics__number'>{today()}</div>
                    <div className='statistics__text'> Сегодня</div>
                </li>
                <li className="statistic__item">
                    <div className='statistics__number'>{allSessions}</div> 
                    <div className='statistics__text'>Всего сессий</div>
                </li>
                <li className="statistic__item">
                    <div className='statistics__number'>{completed}</div> 
                    <div className='statistics__text'>Выполнено</div>
                </li>
                <li className="statistic__item">
                    <div className='statistics__number'>{active}</div>
                    <div className='statistics__text'> Активных</div>
                </li>
            </ul>
            <div className="history__header">История</div>
            <div className="history__log">
                
                {history.length > 0
                    ? history.map(item =>{
                        return  <div key={item.id} className="history__item">
                                    <div>
                                        <div className='history__task'>{item.taskTitle} </div>
                                        <div 
                                            className='history__time'>
                                                {new Date(item.finishedTime).toLocaleString('ru-RU',{
                                            day: '2-digit',
                                            month: '2-digit',
                                            // hour: '2-digit',
                                            // minute: '2-digit'
                                        })}  в 
                                        {new Date(item.finishedTime).toLocaleString('ru-RU',{
                                            // day: '2-digit',
                                            // month: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                        </div>
                                    </div>
                                    <div className='history__duration'>{item.duration} сек</div>
                                </div>
                    })
                    : <div className='history__none'>Нет завершенных сессий</div>   
                }
            </div>
        </div>
    )
}