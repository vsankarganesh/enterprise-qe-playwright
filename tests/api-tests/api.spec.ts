import { test, expect } from "@playwright/test";
import { generatePostData } from "../../testdata/postData";


import { PostClient } from "../../clients/PostClient";


import Ajv from "ajv";
import { postSchema } from "../../schemas/postSchema";

test("Verify GET User API", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

    expect(body.id).toBe(1);
});


test("Verify Create Post API", async ({ request }) => {

   const payload = generatePostData();

    const response = await request.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
            data: payload
        }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe(payload.title);
    expect(body.userId).toBe(payload.userId);
    expect(body.body).toBe(payload.body);
    expect(body.id).toBeGreaterThan(0);

    console.log(body);
});

test("Verify API Chaining", async ({ request }) => {

    // Step 1: Retrieve user
    const userResponse = await request.get(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    expect(userResponse.status()).toBe(200);

    const user = await userResponse.json();
    const userId = user.id;

    // Step 2: Retrieve posts using extracted user ID
    const postClient = new PostClient(request);
    const postsResponse = await postClient.getPostsByUser(userId);

    expect(postsResponse.status()).toBe(200);
    const posts = await postsResponse.json();

    // Step 3: Validate posts
    expect(posts.length).toBeGreaterThan(0);
    const ajv = new Ajv();
    const validate = ajv.compile(postSchema);

    for (const post of posts) {
       expect(post.userId).toBe(userId);
       
       const isValid = validate(post);
       expect(isValid, JSON.stringify(validate.errors)).toBe(true);
    }

    console.log(`Total posts: ${posts.length}`);
   
});