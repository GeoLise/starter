import type { InferRouterInputs, InferRouterOutputs } from "@orpc/server";
import { usersRouter } from "./user";

export const appRouter = {
	users: usersRouter,
};

export type AppRouter = typeof appRouter;
export type AppRouterOutputs = InferRouterOutputs<AppRouter>;
export type AppRouterInputs = InferRouterInputs<AppRouter>;
