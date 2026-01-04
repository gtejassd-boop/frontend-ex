import {Button, FormControl,InputLabel,MenuItem,Paper,Select,TextField,Typography} from '@mui/material'
import Box from '@mui/material/Box'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { host } from "../Components/Api"
import { toast } from 'react-toastify'

export default function AddForm() {
  const navigate = useNavigate()
  const [formData,setFormData]=useState({
    title:'',
    amount:'',
    category:''
  })
  const handleSubmit=async()=>{
    try {
      const res = await axios.post(`${host}/add`,formData);
      if(res.data.success){
        toast.success(res.data.message)
    }
    navigate('/')
      console.log(res)
    } catch (error){
      toast.error(res.data.message)
      console.log(error)
      
    }

  }
  return(
    <div>
        <Box>
            <Typography sx={{textAlign:"center"}}>Insert my Expense</Typography>
        </Box>
        <Box>
            <Paper>
                <TextField id="outlined-basic" label="expense title" variant="outlined" fullWidth sx={{mb:2}}
                onChange={(e)=>setFormData({...formData,title:e.target.value})}value={formData.title}/>
                <TextField type="number" label="amount" variant="outlined" fullWidth sx={{mb:2}}
                onChange={(e)=>setFormData({...formData,amount:e.target.value})}value={formData.amount}/>
                <FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">category</InputLabel>

  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
 
    label="category"
    onChange={(e)=>setFormData({...formData,category:e.target.value})}value={formData.category}
   
  >
    <MenuItem value='protein'>protein</MenuItem>
    <MenuItem value='pre-workout'>pre-workout</MenuItem>
    <MenuItem value='creatine_monohydrate'>creatine monohydrate</MenuItem>
  </Select>
</FormControl>
<Button varient="contained" fullWidth sx={{md:2}} onClick={handleSubmit}>Submit</Button>
<Button varient="contained" fullWidth sx={{md:2}} onClick={()=>navigate('/')}>return to expenses</Button>
            </Paper>
        </Box>
       
    </div>
  )
}