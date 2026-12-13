import { z } from "zod";

export const createTaskSchema = z.object({

    title: z.string()
        .trim()
        .min(3, "Title must be at least 3 characters"),

    description: z.string().optional(),

    status: z.enum(["pending", "completed"]).optional(),

    priority: z.enum(["low", "medium", "high"]).optional(),

    dueDate: z.coerce.date().optional()

});



export const updateTaskSchema = createTaskSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        { message: "At least one field is required" }
    );