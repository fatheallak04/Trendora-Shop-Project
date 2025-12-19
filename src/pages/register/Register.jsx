import { Typography , Box, TextField , Button } from '@mui/material'
import axios from '../../../node_modules/axios';
import React from 'react'
import { useForm } from "react-hook-form";


export default function Register() {

    const {register,handleSubmit} = useForm({})
    const registerForm = async(values)=>{
        console.log(values);
        try{
            const response = await axios.post('https://knowledgeshop.runasp.net/api/Auth/Account/Register',values);
            console.log(response);
        }catch(err){
            console.log(err.response.data);
        }
    }


    return (
            <Box className="register-form">
                <Typography variant='h1'>Register Page</Typography>
                <Box component="form" onSubmit={handleSubmit(registerForm)} sx={{
                        display:'flex' ,
                        flexDirection:'column' ,
                        alignItems:'center',
                        gap:2 ,
                        mt:4}}>
                    <TextField variant='outlined' label="user name" {...register('userName')} />
                    <TextField variant='outlined' label="Full Name" {...register('fullName')}/>
                    <TextField variant='outlined' label="user email" {...register('email')}/>
                    <TextField variant='outlined' label="password" {...register('password')}/>
                    <TextField variant='outlined' label="phone number" {...register('phoneNumber')}/>
                    <Button variant="contained" type="submit">REGISTER</Button>
                </Box>
            </Box>
    )
}
