import { useState, useEffect } from 'react'
import Header from './Header';
import Resourse from './Resourse'

const PickQuest = ({ theme, changePage, changeQuest }) => {
  const res = new Resourse();

  const getQuestCount = () => {
    const counts = {};
    
    // Генерируем кнопки на основе данных из res.THEMES
    Object.keys(res.THEMES).forEach(themeId => {
      const themeData = res.THEMES[themeId];
      if (themeData && themeData.tasks) {
        counts[themeId] = Object.keys(themeData.tasks).map(taskId => ({
          id: taskId,
          desc: themeData.tasks[taskId].desc
        }));
      }
    });

    return counts;
  };

  const handleQuestSelect = (id) => {
    changeQuest(Number(id)); 
    changePage(2)
  }

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const counts = getQuestCount();
    if (counts[theme]) {
      setTasks(counts[theme]);
    } else {
      setTasks([]);
    }
  }, [theme]);

  return (
    <>
      <Header text={`Виберіть задачу з теми "${res.THEMES[theme]["label"]}"`} onBack={() => changePage(0)}/>

      <div
        style={{
          marginTop:50,
          height: '100%',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(6, auto)',
          gridAutoRows: 'min-content',
          justifyContent: 'center',
          alignItems: 'start',
          gap: '10px',
      }}
      >
        {tasks.length > 0 ? (
          tasks.map((task, index) => (
            <div
              key={index}
              style={{
                border: `1px solid #8D5F8C`,
                borderRadius: 10,
                padding: 10,
                margin: 10,
                backgroundColor: `#F5E5E5`,
                cursor: 'pointer'
              }}
              onClick={() => handleQuestSelect(task.id)}
            >
              <h3>Задача {task.id}</h3>
            </div>
          ))
        ) : (
          <p>Немає задач для цієї теми</p>
        )}
      </div>
    </>
  );
};

export default PickQuest;
