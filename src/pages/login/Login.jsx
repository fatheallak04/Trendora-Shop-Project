import { Typography , Box, TextField , Button } from '@mui/material'
import axios from '../../../node_modules/axios';
import React from 'react'
import { useForm } from "react-hook-form";



export default function Login() {
    const {register,handleSubmit} = useForm({})
    const loginForm = async(values)=>{
        console.log(values);
        try{
            const response = await axios.post('https://knowledgeshop.runasp.net/api/Auth/Account/Login',values);
            console.log(response);
            if(response.status === 200){
                localStorage.setItem("Token" , response.data.accessToken)
            }
        }catch(err){
            console.log(err.response.data);
        }
    }


    return (
            <Box className="register-form">
                <Typography variant='h1'>Login Page</Typography>
                <Box component="form" onSubmit={handleSubmit(loginForm)} sx={{
                        display:'flex' ,
                        flexDirection:'column' ,
                        alignItems:'center',
                        gap:2 ,
                        mt:4}}>
                    <TextField variant='outlined' label="user email" {...register('email')}/>
                    <TextField variant='outlined' label="password" {...register('password')}/>
                    <Button variant="contained" type="submit">Login</Button>
                </Box>
            </Box>
    )
}
