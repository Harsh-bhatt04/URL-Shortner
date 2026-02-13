import express from 'express'
import path from 'path'
import cookieParser from 'cookie-parser'
import { URL } from './models/url.js'
import {connectMongoDB} from './connection.js'
import urlRoute from './routes/url.js'
import staticRoute from './routes/staticRouter.js'
import userRoute from './routes/user.js'
import {restrictToLoggedinUserOnly,checkAuth} from './middlewares/auth.js'
const PORT = 8001
const app = express()


app.use(express.urlencoded({extended: false}))
app.use(express.json())
app.use(cookieParser())
app.use('/user', userRoute)
app.use('/url',restrictToLoggedinUserOnly,urlRoute)
app.use('/',checkAuth,staticRoute)
connectMongoDB('mongodb://127.0.0.1:27017/short-url')

app.set('view engine','ejs')//telling engine that we are using ejs for the server side rendering 
app.set('views',path.resolve("./views"))//telling where it is stored 


app.get('/url/:shortId',async (req,res)=>{
    const shortId = req.params.shortId
    const entry = await URL.findOneAndUpdate({
        shortId
    },{$push:{
        visitHistory:{
            timestamp: Date.now()
        }
    }})
    console.log(entry)
    res.redirect(entry.redirectUrl)
})



app.listen(PORT,()=> console.log(`Server started at PORT: ${PORT}`))