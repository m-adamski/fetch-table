import { z } from "zod/mini";

export const responseSchema = z.object({
    "data": z.array(
        z.array(
            z.object({
                "column": z.string(),
                "className": z.optional(z.string()),
                "value": z.nullable(z.union([z.string(), z.number()]))
            })
        )
    ),
    "pagination": z.optional(z.object({
        "page": z.number(),
        "pageSize": z.number(),
        "totalPages": z.number(),
    })),
    "totalRecords": z.number()
});

export type ResponseSchema = z.infer<typeof responseSchema>;
