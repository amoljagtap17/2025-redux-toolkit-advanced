import { schema } from "normalizr";

// Define normalizr entity schemas
export const userEntity = new schema.Entity("users");

export const commentEntity = new schema.Entity("comments");

export const articleEntity = new schema.Entity("articles");
