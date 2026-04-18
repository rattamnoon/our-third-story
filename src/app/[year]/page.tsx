import { z } from "zod";
import { YearStoryClient } from "@/components/YearStoryClient";

const yearParamSchema = z.object({
  year: z.string().regex(/^\d{4}$/, "ปีต้องเป็นตัวเลข 4 หลัก"),
});

export default async function YearStoryPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const resolvedParams = await params;
  const parsedYear = yearParamSchema.safeParse(resolvedParams);
  const year = parsedYear.success ? parsedYear.data.year : "2026";

  return <YearStoryClient year={year} />;
}
