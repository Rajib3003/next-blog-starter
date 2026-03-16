
import { Router } from "express";

import { PostController } from "./post.controller";

const router = Router()

router.get(
    "/",
    PostController.getAllPosts
)

router.post(
    "/",
    PostController.createPost
)
router.get(
    "/:id",
    PostController.getPostById
)
router.put(
    "/:id",
    PostController.updatePost
)
router.delete(
    "/:id",
    PostController.deletePost
)

export const PostRoutes = router