import express, { Express } from "express";
import cors from "cors";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

import authRoutes from "./features/auth/auth.routes";
import usersRoutes from "./features/users/users.routes";
import weightRoutes from "./features/weight/weight.routes";
import foodRoutes from "./features/food/food.routes";
import recipesRoutes from "./features/recipes/recipes.routes";
import workoutsRoutes from "./features/workouts/workouts.routes";
import exercisesRoutes from "./features/exercises/exercises.routes";
import quotesRoutes from "./features/quotes/quotes.routes";
import progressRoutes from "./features/progress/progress.routes";

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/users", usersRoutes);
  app.use("/api/weight", weightRoutes);
  app.use("/api/food", foodRoutes);
  app.use("/api/recipes", recipesRoutes);
  app.use("/api/workouts", workoutsRoutes);
  app.use("/api/exercises", exercisesRoutes);
  app.use("/api/quotes", quotesRoutes);
  app.use("/api/progress", progressRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
