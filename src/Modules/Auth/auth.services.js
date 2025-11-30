import { userModel } from "../../DB/Models/user.model.js"

//crete the user
export const register = async (req,res)=>{
    try{
        const {first_name,last_name,email,password,gender,dob} = req.body
        const user = await userModel.create({first_name,last_name,email,password,gender,dob})
        return res.status(201).json({message:'user created successfully', user})
    }catch(error){
            if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
         return res.status(500).json({message:'failed to create user', error})
    }
}


//login
export const login = async (req,res)=>{
    try{
        const {email,password} = req.body
        const user = await userModel.findOne({where: {email}})
        if(!user){
            return res.status(404).json({message:'User Not Found'})
        }
        if(user.password!=password){
            return res.status(401).json({message:'Invalid Password'})
        }
        return res.status(200).json({message:'User loged in successfully',user})
    }
    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to create user', error})
    }
}

