import * as React from 'react';
import { useState } from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { Divider } from '@mui/material';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import ToDo from './ToDo';
import Button from '@mui/material/Button';
import { v4 as uuidv4 } from 'uuid';
import { useContext,useEffect } from 'react';
import { TodoContext } from '../Contexts/TodoContext';
export default function TodoList() {
const {Todos,setToDos} = useContext(TodoContext)
const [inputValue,setinputValue] = useState("")
const [displayedtodo,setdisplayedtodo] = useState("all")
function changedisplayed(e) {
  setdisplayedtodo(e.target.value)
}
  useEffect(()=>{
    const storedTodo = JSON.parse(localStorage.getItem("todo")) ?? []
    setToDos(storedTodo)
  },[])
  function handleAddClick() {
    const tasks = {
      id:uuidv4(),
      title:inputValue,
      isCompleted:false
    }
   const updatedtodos = [...Todos,tasks]
   setToDos(updatedtodos)
   localStorage.setItem("todo",JSON.stringify(updatedtodos))
    setinputValue("")
  }
  const donetasks = Todos.filter((t)=> {
    return t.isCompleted
  })
  const undonetasks = Todos.filter((t)=> {
    return !t.isCompleted
  })
  let rendertodo = Todos
  if(displayedtodo=="done") {
    rendertodo = donetasks
  }else if(displayedtodo=="undone") {
    rendertodo = undonetasks
  }else {
    rendertodo = Todos
  }
  const TodosList = rendertodo.map((t)=> {
    return <ToDo todo={t} key={t.id}/>
  })

  return (
    <>
      <Container maxWidth="md" style={{
        maxHeight:'80vh', overflowY:'scroll',scrollbarWidth:'none'
      }}>
        <Card sx={{ minWidth: 275, padding: '10px' }}>
          <CardContent>
            <Typography gutterBottom variant="h3">
              My Tasks
            </Typography>
          </CardContent>

          <Divider />

          <ToggleButtonGroup exclusive style={{ marginTop: '30px' }} value={displayedtodo} onChange={changedisplayed}>
            <ToggleButton value="all" className="toggleStyle">
              All
            </ToggleButton>
            <ToggleButton value="done" className="toggleStyle">
              Done
            </ToggleButton>
            <ToggleButton value="undone" className="toggleStyle">
              UnDone
            </ToggleButton>
          </ToggleButtonGroup>
            {TodosList}
          <Grid
            container
            spacing={2}
            style={{ marginTop: '20px', alignItems: 'center' ,display:'flex',justifyContent:'space-around'}}
          >
            <Grid item xs={8}>
              <TextField
              value={inputValue}
              onChange={(e) => {
                setinputValue(e.target.value)
              }}
                id="outlined-basic"
                label="Task"
                variant="outlined"
                fullWidth
                className='input'
                 sx={{
    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "pink",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "pink",
    },
  }}
              />
            </Grid>

            <Grid item xs={4}>
              <Button
              disabled={inputValue.length == 0}
                variant="outlined"
                className="add"
                fullWidth
                style={{ height: '56px',width:' 100px' }}
                onClick={()=> {
                  handleAddClick()
                }}
              >
                Add
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </>
  );
}
