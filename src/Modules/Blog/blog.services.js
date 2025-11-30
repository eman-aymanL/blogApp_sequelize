import { where } from "sequelize"
import { blogModel } from "../../DB/Models/blog.model.js"
import { userModel } from "../../DB/Models/user.model.js"

export const createBlog = async (req,res)=>{
    try{
        const{title,content,userid} = req.body 
        const user = await userModel.findByPk(userid)
        if(!user){
            return res.status(404).json({message:'user Not Found'})
        }
        const blog =await blogModel.create({title,content,userid})

        return res.status(201).json({message:'Blog created successfully',blog})

    }
    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to create blog', error})
    }
}

export const updateBlog = async (req,res)=>{

    try{
        const {blogId} = req.params
        const {title,content,userid} = req.body

        const user = await userModel.findByPk(userid)
        if(!user){
            return res.status(404).json({message:'user Not Found'})
        }
        const blog = await blogModel.findByPk(blogId)
        if(!blog){
            return res.status(404).json({message:'blog Not Found'})
        }
        if(blog.userid !== userid){
    return res.status(403).json({message:"Not allowed"})
}

        const updatedBlog = await blogModel.update({title,content},{where:{id:blogId}})
        if(updatedBlog[0]===0){
            return res.status(400).json({message:'Failed to update blog'})
        }
        return res.status(200).json({message:'Blog updated successfully',updatedBlog})

    }

    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to create blog', error})
    }



}

export const deleteBlog = async (req,res)=>{
    try{
        const {blogId} = req.params
        const {userid} = req.body
         const user = await userModel.findByPk(userid)
        if(!user){
            return res.status(404).json({message:'user Not Found'})
        }
        const blog = await blogModel.findByPk(blogId)
        if(!blog){
            return res.status(404).json({message:'blog Not Found'})
        }
        if(blog.userid !== userid){
    return res.status(403).json({message:"Not allowed"})
}
const deletedBlog = await blogModel.destroy({where:{id:blogId}})
return res.status(200).json({message:'Blog deleted successfully',deletedBlog})

    }
    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to delete blog', error})
    }
}

export const getBlogs = async(req,res)=>{
    try{
        const blogs = await blogModel.findAll({
            include: userModel})
        return res.status(200).json({message:'blogs fetched successfully',blogs})
    }
    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to fetch blog', error})
    }
}

export const getBlogsByUser = async(req,res)=>{
    try{
        const {userId} = req.params
        const blogs = await blogModel.findAll({
            where:{userId: userId},
            include:{
                model:userModel,
                required:true
            }
        })
        return res.status(200).json({message:'Blogs for user fetched successfully',blogs})
    }
    catch(error){
        if(error.errors){
                return res.status(400).json({message:'Error',error: error.errors.map((err)=> err.message ) })
            }
        return res.status(500).json({message:'failed to fetch blogs for user', error})
    }
}