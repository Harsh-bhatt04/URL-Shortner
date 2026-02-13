import User from "../models/user.js";
import {setUser} from '../service/auth.js'
import {v4 as v4uuid} from 'uuid'

export async function handleUserSignUp(req,res) {
    const {name, email, password} = req.body;

    await User.create({
        name,
        email,
        password
    })
    return res.redirect('/')
}

export async function handleUserLogin(req,res) {
    const { email, password} = req.body;

    const user = await User.findOne({email,password})
    if(!user) return res.render("login",{error: "Invalid Username or Password"})
    
    // const sessionId = v4uuid();
    // setUser(sessionId,user)
    const token = setUser(user)
    res.cookie("uid",token)
    return res.redirect('/')
}


