import { Router } from "express";
import { db } from "@workspace/db";
import { exercisesTable, categoriesTable } from "@workspace/db";
import { eq, ilike, and, sql } from "drizzle-orm";
import {
  ListExercisesQueryParams,
  GetExerciseParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/exercises", async (req, res) => {
  try {
    const parsed = ListExercisesQueryParams.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid query parameters" });
      return;
    }

    const { categoryId, search, difficulty } = parsed.data;

    const conditions = [];
    if (categoryId != null) {
      conditions.push(eq(exercisesTable.categoryId, categoryId));
    }
    if (difficulty) {
      conditions.push(eq(exercisesTable.difficulty, difficulty));
    }
    if (search) {
      conditions.push(ilike(exercisesTable.name, `%${search}%`));
    }

    const exercises =
      conditions.length > 0
        ? await db
            .select()
            .from(exercisesTable)
            .where(and(...conditions))
        : await db.select().from(exercisesTable);

    res.json(exercises);
  } catch (err) {
    req.log.error({ err }, "Failed to list exercises");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/exercises/featured", async (req, res) => {
  try {
    const featured = await db
      .select()
      .from(exercisesTable)
      .where(eq(exercisesTable.isFeatured, true));
    res.json(featured);
  } catch (err) {
    req.log.error({ err }, "Failed to get featured exercises");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/exercises/:id", async (req, res) => {
  try {
    const parsed = GetExerciseParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid exercise ID" });
      return;
    }

    const [exercise] = await db
      .select()
      .from(exercisesTable)
      .where(eq(exercisesTable.id, parsed.data.id));

    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }

    res.json(exercise);
  } catch (err) {
    req.log.error({ err }, "Failed to get exercise");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const totalExercisesResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(exercisesTable);

    const totalCategoriesResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(categoriesTable);

    const breakdown = await db
      .select({
        category: exercisesTable.categoryName,
        count: sql<number>`count(*)::int`,
      })
      .from(exercisesTable)
      .groupBy(exercisesTable.categoryName);

    res.json({
      totalExercises: totalExercisesResult[0]?.count ?? 0,
      totalCategories: totalCategoriesResult[0]?.count ?? 0,
      breakdown,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
