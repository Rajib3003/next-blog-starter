
import { prisma } from '../../config/db';
import { Post, Prisma} from '../../generated/prisma/client';

const createPost = async (Payload: Prisma.PostCreateInput) : Promise<Post> => {
    try {
        console.log("create post service file", Payload);
        const createPost = await prisma.post.create({
            data: Payload
        });        
        return createPost ;
    } catch (error) {
        console.error("Error creating post:", error);
        throw error; 
    }
}
const getAllPosts = async () => {
    try {
        const result = await prisma.post.findMany({
            select: {
                id: true,
                title: true,
                content: true,
                authorId: true
            }
        });
        return result;
    } catch (error) {
        console.error("Error fetching posts:", error);
        throw error;
    }
}

const getPostById = async (id: number) => {
    try {
        const post = await prisma.post.findUnique({
            where: { id },
            select: {
                id: true,
                title: true,
                content: true,
                authorId: true
            }
        });
        return post;
    } catch (error) {
        console.error(`Error fetching post with id ${id}:`, error);
        throw error;
    }
}

const updatePost = async (id: number, Payload: Prisma.PostUpdateInput) => {
    try {
        const updatedPost = await prisma.post.update({
            where: { id },
            data: Payload
        });
        return updatedPost;
    }
    catch (error) {
        console.error(`Error updating post with id ${id}:`, error);
        throw error;
    }   
}

const deletePost = async (id: number) => {
    try {
        await prisma.post.delete({
            where: { id }
        });
    } catch (error) {
        console.error(`Error deleting post with id ${id}:`, error);
        throw error;
    }
}

export const PostService = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
}