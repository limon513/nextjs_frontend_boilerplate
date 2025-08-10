import { z } from "zod";

export const createExpenseTypeValidationSchema = z.object({
  type: z
    .string()
    .min(3, "ক্যাটাগরির নাম কমপক্ষে ৩ অক্ষর হবে")
    .max(50, "ক্যাটাগরির নাম সর্বোচ্চ ৫০ অক্ষরের মধ্যে হবে"),
});
