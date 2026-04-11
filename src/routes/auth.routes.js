import express from 'express';
import { signup } from '../controllers/auth.controller.js';
import { arcjetMiddleware } from '../middleware/arcjet.middleware.js';
const authROutes =express.Router();

authROutes.post('/sign-up',
    arcjetMiddleware,
    signup)
authROutes.post('/sign-in',(req,res)=>{
    res.send('POST /api/auth/sign-in response')
})
authROutes.post('/sign-out',(req,res)=>{
    res.send('POST /api/auth/sign-out response')
})

export default authROutes;