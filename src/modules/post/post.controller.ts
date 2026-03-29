import { Request, Response } from "express";
import { PostService } from "./post.service";

const createPost = async (req: Request, res: Response) => {
    console.log("createpost")
    const result = await PostService.createPost(req.body);
    res.status(201).json(result);
};

const getAllPosts = async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search as string || "";
    const isFeatured = req.query.isFeatured? req.query.isFeatured === "true" : undefined;
    const tags = req.query.tags? (req.query.tags as string).split(",") : [];
    const sortBy = req.query.sortBy as string || "createdAt";
    const sortOrder = req.query.sortOrder as string || "desc";

    // const offset = (page - 1) * limit;
    const result = await PostService.getAllPosts({page, limit, search, isFeatured, tags});
    res.status(200).json(result);
};

const getPostById = async (req: Request, res: Response) => {
    const result = await PostService.getPostById(Number(req.params.id));
    if (result) {
        res.status(200).json(result);
    } else {
        res.status(404).json({ message: "Post not found" });
    }
};

const updatePost = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = await PostService.updatePost(id, req.body);
    res.status(200).json(result);
};

const deletePost = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await PostService.deletePost(id);
    res.status(200).json({ message: "Post deleted successfully" });
};


export const PostController = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
}