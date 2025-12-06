import './App.css'
import TodoList from './Components/TodoList'
import { v4 as uuidv4 } from 'uuid';
import { TodoContext } from './Contexts/TodoContext'
import { useState } from 'react';
const initialTodos = [
  {
    id:uuidv4(),
    title:'Studying',
    isCompleted:false
  },
  {
    id:uuidv4(),
    title:'reading',
    isCompleted:false
  },
  {
    id:uuidv4(),
    title:'watching',
    isCompleted:false
  },
  {
    id:uuidv4(),
    title:'praying',
    isCompleted:false
  },
]
function App() {
  const[Todos,setToDos] = useState(initialTodos)
  return (
    <>
    <TodoContext.Provider value={{Todos,setToDos}}>
      <TodoList/>
      </TodoContext.Provider>
    </>
  )
}

export default App
