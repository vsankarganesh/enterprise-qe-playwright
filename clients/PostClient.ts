import { APIRequestContext, APIResponse } from "@playwright/test";
import { Post } from "../models/Post"

export class PostClient {

    constructor(private readonly request: APIRequestContext) {}

    async getPostsByUser(userId: number): Promise<APIResponse> {

        return await this.request.get("/posts", {
            params: { userId: userId }
        });

    }
    
    async createPost(payload: Post): Promise<APIResponse> {
    return await this.request.post("/posts", {
        data: payload
    });
}
}