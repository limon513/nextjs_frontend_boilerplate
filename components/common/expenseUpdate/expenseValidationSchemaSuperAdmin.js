import { z } from "zod";

export const updateExpenseSuperAdminValidationSchema = z.object({
  // branchId: z.string().min(1, "ব্রাঞ্চ নির্বাচন করুন"),
  expenseTypeId: z.string().min(1, "ব্যয়ের ধরণ নির্বাচন করুন"),
  frequency: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.enum(["daily", "weekly", "monthly", "yearly"], {
      required_error: "সময়সীমা প্রদান করুন",
    })
  ),
  frequencyValue: z.string().min(1, "সময়সীমা নির্ধারন করুন"),
  amount: z
    .string({
      invalid_type_error: "শুধুমাত্র ইংরেজি সংখ্যা প্রযোজ্য",
      required_error: "পরিমাণ প্রদান করুন",
    })
    .min(1, "ব্যয়ের পরিমাণ কমপক্ষে ১ ডিজিট হবে")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "ব্যয়ের পরিমাণ নেগেটিভ ভ্যালু হতে পারবে না",
    }),
  files: z
    .any()
    .optional()
    .refine(
      (files) => {
        if (!files || files.length === 0) return true;
        const allowedTypes = ["image/", "application/pdf"];
        return Array.from(files).every((file) =>
          allowedTypes.some((type) => file.type.startsWith(type))
        );
      },
      {
        message: "শুধুমাত্র ইমেজ এবং পিডিএফ ফাইল প্রযোজ্য",
      }
    ),
  reasonOfExpense: z.string().min(5, "মন্তব্য/নোট কমপক্ষে ৫ অক্ষরের হবে"),
});
