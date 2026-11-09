import * as zod from "zod";

export const TokenScheman = zod.object({
    url: zod.string(),
    method: zod.string(),
    body: zod.object({
        username: zod.string(),
        password: zod.string(),
        expiresInMins: zod.number(),
    }),
});