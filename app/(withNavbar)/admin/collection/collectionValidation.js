import { z } from "zod";

export const collectionExpenseValidationSchema = z.object({
  expenseTypeId: z.string().min(1, "ব্যয়ের ধরণ নির্বাচন করুন"),
  amount: z
    .string({
      invalid_type_error: "শুধুমাত্র ইংরেজি সংখ্যা প্রযোজ্য",
      required_error: "পরিমাণ প্রদান করুন",
    })
    .min(1, "ব্যয়ের পরিমাণ কমপক্ষে ১ ডিজিট হবে")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "ব্যয়ের পরিমাণ নেগেটিভ ভ্যালু প্রযোজ্য নয়",
    }),
  // files: z
  //   .any()
  //   .optional()
  //   .refine(
  //     (files) => {
  //       if (!files || files.length === 0) return true;
  //       const allowedTypes = ["image/", "application/pdf"];
  //       return Array.from(files).every((file) =>
  //         allowedTypes.some((type) => file.type.startsWith(type))
  //       );
  //     },
  //     {
  //       message: "শুধুমাত্র ইমেজ এবং পিডিএফ ফাইল প্রযোজ্য",
  //     }
  //   ),
  files: z
    .any()
    .transform((value) => {
      if (!value) return [];
      if (value instanceof FileList) return Array.from(value);
      if (Array.isArray(value)) return value;
      return [value];
    })
    .refine((files) => files.length > 0, {
      message: "ইনভয়েস আপলোড করুন",
    })
    .refine(
      (files) => {
        const allowedTypes = ["image/", "application/pdf"];
        return Array?.from(files).every((file) =>
          allowedTypes.some((type) => file.type.startsWith(type))
        );
      },
      {
        message: "শুধুমাত্র ছবি বা PDF ফাইল প্রযোজ্য",
      }
    ),
  reasonOfExpense: z.string().min(5, "মন্তব্য/নোট কমপক্ষে ৫ অক্ষরের হবে"),
});
