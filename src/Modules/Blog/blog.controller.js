import { Router } from "express";
import * as blogService from './blog.services.js'
const router = Router()

router.post('/create',blogService.createBlog)
router.patch('/update/:blogId',blogService.updateBlog)
router.delete('/delete/:blogId',blogService.deleteBlog)
router.get('/',blogService.getBlogs)
router.get('/user/:userId', blogService.getBlogsByUser)

export default router; 