import { z } from "zod";

export const createUserWithEmailPasswordInputModel = z.object({
  fullName: z.string().describe("name of the user"),
  email: z.email().describe("email address of the user"),
  password: z.string().describe("password of the user"),
});

export const createUserWithEmailPasswordOutputModel = z.object({
  id: z.string().describe("id of the user created"),
});
