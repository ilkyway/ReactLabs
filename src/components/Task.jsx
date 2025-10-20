import { useState } from 'react'
import Header from './Header'
import Description from './Description'
import SumbitBtn from './SumbitBtn'
import Resourse from './Resourse'

const Task = ({ theme, quest, task, changePage }) => {
  const res = new Resourse(quest, theme);

  const [result, setResult] = useState("");

  return (
    <>
    <Header text={`Задача ${quest} з теми "${ res.THEMES[theme]["label"]}"`} onBack={()=>{changePage(1)}}/>

    <Description text={task["desc"]}/>

    <div style={{marginTop:50,height:`100%`, width:`100%`, display:`flex`, flexDirection:`column`}}>
      <div style={{height:`auto`, width:`100%`, alignItems:`center`, display:`flex`, flexDirection:`column`}}>
        {task["inputs"]?.map((input, index) => (
            <div key={index}>{input}</div>
        ))}
        <SumbitBtn text={`Перевірити`} onClick={()=>{setResult(task["onCalc"]())}}/>
      </div>
      <h2 style={{marginLeft:5}}>Результат:</h2>
      <pre style={{marginLeft:5, fontSize: '14px', fontFamily: 'monospace', whiteSpace: 'pre-wrap'}}>{result}</pre>
    </div>
    </>
  )
}

export default Task