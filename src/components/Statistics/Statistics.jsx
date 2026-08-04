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
        <>
            <div className="statistics__header">Статистика</div>
            <ul className="statistic__list">
                <li className="statistic__item">{today()} Сегодня</li>
                <li className="statistic__item">{allSessions} Всего сессий</li>
                <li className="statistic__item">{completed} Выполнено</li>
                <li className="statistic__item">{active} Активных</li>
            </ul>
            <div className="history__header">История</div>
            <div className="history__log">
                
                {history.length > 0
                    ? history.map(item =>{
                        return  <div key={item.id} className="history__item">
                                    <div>Задача: {item.taskTitle} </div>
                                    <div>Завершена в {new Date(item.finishedTime).toLocaleString('ru-RU',{
                                        // day: '2-digit',
                                        // month: '2-digit',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}</div>
                                    <div>Длительность: {item.duration} секунд</div>
                                </div>
                    })
                    : <div className='history__none'>Нет завершенных сессий</div>   
                }
            </div>
        </>
    )
}