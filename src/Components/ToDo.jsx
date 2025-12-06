import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Grid, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import Typography from '@mui/material/Typography';
import { useContext , useState } from 'react';
import { TodoContext } from '../Contexts/TodoContext';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

export default function ToDo({todo}) {
   const [showDialog , setShowDialog] = useState(false)
   const [showEditDialog, setshowEditdialog] = useState(false)
   const [updatedtodo,setupdatedtodo] = useState({title:todo.title})
const {Todos,setToDos} = useContext(TodoContext)
function handleDeleteDialog() {
  setShowDialog(true)
}
function handleEditDialog() {
  setshowEditdialog(true)
}
function handleDeleteClose() {
  setShowDialog(false)
}
function hndleEditClose() {
  setshowEditdialog(false)
}
  function handleCheckClick() {
   const updatedtodo = Todos.map((t)=> {
    if(t.id == todo.id) {
      t.isCompleted = !t.isCompleted
    }
    return t
   })
   localStorage.setItem("todo",JSON.stringify(updatedtodo))
   setToDos(updatedtodo)
  }
  function handleDeleteClick() {
    const updatedtodo = Todos.filter((t)=> {
      return (t.id != todo.id)
    })
      localStorage.setItem("todo",JSON.stringify(updatedtodo))

    setToDos(updatedtodo)
  }
function handleEditConfirm() {
  const updatedtodos= Todos.map((t)=> {
    if(t.id == todo.id) {
      return {...t, title:updatedtodo.title}
    }else{
      return t
    }
  })
  localStorage.setItem("todo",JSON.stringify(updatedtodos))
  setToDos(updatedtodos)
  setshowEditdialog(false)
}
  return (
   
    <>
      <Dialog open={showEditDialog} onClose={hndleEditClose}>
        <DialogTitle>Edit</DialogTitle>
        <DialogContent>
          <DialogContentText>
           Edit the task
          </DialogContentText>
          <form >
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="task"
              label="Edit the task"
              type="text"
              fullWidth
              variant="outlined"
              value={updatedtodo.title}
              onChange={(e)=> {
                setupdatedtodo({...updatedtodo, title :e.target.value})
              }}
               sx={{
    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "pink",
    },
    "& .MuiInputLabel-root.Mui-focused": { 
      color: "pink",
    }
  }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={hndleEditClose} style={{color:'pink'}}>Close</Button>
          <Button style={{color:'pink'}} onClick={handleEditConfirm}>
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
      onClose={handleDeleteClose}
        open={showDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are You Sure You want to delete?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            This task will deleted Permenantly
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} style={{color:'pink'}}>Close</Button>
          <Button autoFocus style={{color:'pink'}} onClick={handleDeleteClick}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Card
        sx={{
          minWidth: 275,
          backgroundColor: 'pink',
          marginTop: '10px'
        }}
      >
        <CardContent>
          <Grid container spacing={10} style={{ textAlign: 'left' }}>
            <Grid item xs={8}>
              <Typography  variant='h5' style={{textDecoration:todo.isCompleted?"line-through":'none'}}>
       {todo.title}
        </Typography>
            </Grid>

            <Grid
              item
              xs={4}
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                alignItems: "center"
              }}
            >
              <IconButton aria-label="check" style={{ backgroundColor: todo.isCompleted? '#8bc34a' : 'white' }} className='check' onClick={()=> {
                handleCheckClick()
              }}>
                <CheckIcon />
              </IconButton>

              <IconButton aria-label="edit" style={{ backgroundColor: 'white' }} className='edit' onClick={handleEditDialog}>
                <ModeEditIcon />
              </IconButton>

              <IconButton aria-label="delete" style={{ backgroundColor: 'white'}} className='delete' onClick={handleDeleteDialog}>
                <DeleteIcon  />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
