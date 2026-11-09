import * as zod from "zod";

export const AddCustomerSchema = zod.object({
    url: zod.string(),
    method: zod.string(),
    body: zod.object({
        firstName: zod.string(),
        lastName: zod.string(),
        age: zod.number(),
    }),
});

export const GetCustomerSchema = zod.object({
    url: zod.string(),
    method: zod.string(),
    headers: zod.object({
        Authorization: zod.string(),
    }),
});
