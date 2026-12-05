import { useState } from 'react'
import './EditTaskModal.css'

export default function EditTaskModal({task, onClose, onSave}){
    const [title, setTitle] = useState(task.title)
    const [description, setDescription] = useState(task.description)

    function handleSave(){
        onSave(task.id, title, description)
    }

    return (
        <div className='wrapper__modal'>
            <div className='modal'>
                <div className='modal__header'>Редактировать задачу</div>
                <div>Название</div>
                <input 
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className='modal__input'
                />
                <div>Описание</div>
                <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)} 
                    placeholder='Добавить описание задачи...'  
                    className='modal__textarea' 
                />
                <div className='modal__buttons'>
                    <button className='button' onClick={onClose}>Отмена</button>
                    <button className='button modal__button-save' onClick={handleSave}>Сохранить</button>
                </div>
                
            </div>
        </div>
        
    )
}