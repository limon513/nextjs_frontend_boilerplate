const { z } = require("zod");

export const forgetPasswordValidationSchema = z.object({
  email: z
    .string({
      required_error: "ইমেইল অথবা মোবাইল নাম্বার প্রযোজ্য",
      invalid_type_error: "শুধুমাত্র স্টিং প্রযোজ্য",
    })
    .refine(
      (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
        /^(?:\+88|88)?01[3-9]\d{8}$/.test(value),
      {
        message: "ভ্যালিড ইমেইল এবং বাংলাদেশ মোবাইল নাম্বার প্রযোজ্য",
      }
    ),
});
