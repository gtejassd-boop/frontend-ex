import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import axios from 'axios';
import { host } from './Api';


export default function BasicTable({fetchedData}) {
  const navigate=useNavigate();
  const handleDelete=async(id)=>{
    try {
      const res=await axios.delete(`${host}/deleteData/${id}`)
      console.log(res)
      if(res.data.success){
        toast.success(res.data.success)
      }
    } catch (error) {
      console.log(error)
  
    }
  }
    console.log("fetchData",fetchedData)
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>SI.NO</TableCell>
            <TableCell >Title</TableCell>
            <TableCell >Category</TableCell>
            <TableCell >Amount</TableCell>
            <TableCell >Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fetchedData.map((row,index) => (
            <TableRow
              key={row._id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">{index+1}
                </TableCell>
                <TableCell component="th" scope="row">{row.title} </TableCell>
          
              <TableCell align="right">{row.category}</TableCell>
               <TableCell align="right">{row.amount}</TableCell>
              <TableCell align="right">{row.createdAt}</TableCell>
              <TableCell>
                <Button color='secondary' onClick={()=>navigate(`/edit/${row._id}`)}>Edit</Button>
            <Button color='error' onClick={()=>handleDelete(`${row._id}`)}>delete </Button>
            </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
