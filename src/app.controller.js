import authRouter from './Modules/Auth/auth.controller.js'
import userRouter from './Modules/User/user.controller.js'
import blogRouter from './Modules/Blog/blog.controller.js'
import {connectionDB} from './DB/connection.js'
import {syncTables} from './DB/connection.js'
import {userModel} from './DB/Models/user.model.js'
import { blogModel } from './DB/Models/blog.model.js'


const bootstrap =async (app,express)=>{
    app.use(express.json())
    await connectionDB()
    await syncTables()


    


    app.use('/api/auth',authRouter)
    app.use('/api/user',userRouter)
    app.use('/api/blog',blogRouter)

    app.all('/*dummy',(req,res)=>{
        return res.status(404).json({message:'Not Found Handler'})
    })
}

export default bootstrap;

