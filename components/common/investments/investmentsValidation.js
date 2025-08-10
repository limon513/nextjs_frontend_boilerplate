import { z } from "zod";

export const createInvestmentsValidationSchema = (maxWithdrawLimit) =>
  z
    .object({
      branch: z.union([
        z.string().min(1, "ব্রাঞ্চ নির্বাচন করুন"),
        z.array(z.string()).min(1, "অন্তত একটি ব্রাঞ্চ নির্বাচন করুন"),
      ]),
      amount: z
        .string({
          required_error: "পরিমাণ প্রদান করুন",
          invalid_type_error: "শুধুমাত্র ইংরেজি সংখ্যা প্রযোজ্য",
        })
        .min(1, "অর্থের পরিমাণ লিখুন")
        .refine((val) => /^[0-9]+$/.test(val), {
          message: "শুধুমাত্র ইংরেজি সংখ্যা প্রযোজ্য",
        }),
      files: z
        .any()
        .transform((value) => {
          if (!value) return [];
          if (value instanceof FileList) return Array.from(value);
          if (Array.isArray(value)) return value;
          return [value];
        })
        .refine((files) => files.length > 0, {
          message: "বিনিয়োগের লিখিত প্রমাণ আপলোড করুন",
        })
        .refine(
          (files) => {
            const allowedTypes = ["image/", "application/pdf"];
            return Array.from(files).every((file) =>
              allowedTypes.some((type) => file.type.startsWith(type))
            );
          },
          {
            message: "শুধুমাত্র ছবি বা PDF ফাইল প্রযোজ্য",
          }
        ),
      remarks: z.string().min(5, "মন্তব্য/নোট কমপক্ষে ৫ অক্ষরের হবে"),
      investmentType: z.string().min(1, "বিনিয়োগের ধরন নির্বাচন করুন"),
    })
    .superRefine((data, ctx) => {
      if (data.investmentType === "2") {
        const amount = Number(data.amount);
        if (amount > maxWithdrawLimit) {
          ctx.addIssue({
            path: ["amount"],
            code: z.ZodIssueCode.custom,
            message: `সর্বোচ্চ ${maxWithdrawLimit} টাকা উত্তোলন করা যাবে`,
          });
        }
      }
    });
