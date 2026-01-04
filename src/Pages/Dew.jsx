import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Table from '../Components/Table'
import Fbutton from '../Components/Fbutton'
import axios from 'axios'
import { toast} from 'react-toastify'
import { host } from '../Components/Api'
import BasicTable from '../Components/Table'



export default function Dew() {
  const [expense,setExpense]=useState([]);
  console.log("expense" ,expense)
  const fetchData=async()=>{
    try {
      const res= await axios.get(`${host}/view`);
      // console.log(res)
      // if(res.data.success){
        setExpense(res.data.data)
        console.log("dataaaaaa",res.data.data)
      // }
    } catch (error) {
      console.log(error)
      //toast.error(res.data.message)
      
    }
  }

//useEffect
useEffect(()=>{
  fetchData();
},[])

  return (
    <div>
        <Typography sx={{textAlign:"center",fontWeight:"bold"}}>
            Expense Tracker
        </Typography>
        <Box>
            <BasicTable fetchedData={expense}/>
            <Fbutton/>
            
        </Box>
    </div>
  )
}
