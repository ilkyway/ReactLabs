import './App.css'
import React, { useState } from 'react'
import PickTheme from './components/PickTheme';
import PickQuest from './components/PickQuest';
import TaskTest from './components/Task';
import Resourse from './components/Resourse';

const App = () =>{
  const [page, setPage] = useState(0);
  //0 - pick theme
  //1 - pick quest
  //2 - show quest
  const [theme, setTheme] = useState(0);
  const [quest, setQuest] = useState(1);

  const res = new Resourse(quest, theme)
  
  const changeTheme = (theme) =>{
   setTheme(theme)
   setPage(1)
  }

  const changeQuest = (questId) => {
    setQuest(questId);
    setPage(2);
  };

  return (
    <>
    <div style={{height:`100%`, width:`100%`, justifyContent:`center`, alignItems:`center`, display:`flex`, flexDirection:`column`, backgroundColor:`#DDC3C3`}}>
      {page === 0 && (
        <PickTheme changeTheme={changeTheme}/>
      )}
      {page === 1 && (
        <PickQuest theme={theme} changePage={setPage} changeQuest={changeQuest}/>
      )}
      {page === 2 && (
        <TaskTest theme={theme} quest={quest} task={res.THEMES[theme]["tasks"][quest]} changePage={setPage}/>
      )}
      </div>
    </>
  )
}

export default App
