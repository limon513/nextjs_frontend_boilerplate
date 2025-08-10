const { z } = require("zod");

export const branchAndTimeValidationSchema = z.object({
  branch: z.string().min(1, "ব্রাঞ্চ নির্বাচন আবশ্যক"),
  schedule: z.string().min(1, "ব্যাচের সময় নির্বাচন আবশ্যক"),
});
