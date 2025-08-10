import { z } from "zod";

export const loginValidationSchema = z.object({
  emailOrPhone: z
    .string({
      required_error: "ইমেইল অথবা মোবাইল নাম্বার প্রযোজ্য",
      invalid_type_error: "শুধুমাত্র স্টিং প্রযোজ্য",
    })
    .refine(
      (value) => {
        const input = value.trim().replace(/[\s\-]/g, ""); // remove spaces & dashes

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const bdPhoneRegex = /^(?:\+?88|0)?1[3-9]\d{8}$/;
        const myPhoneRegex = /^(?:\+?60|0)1[0-9]{8,9}$/;

        return (
          emailRegex.test(input) ||
          bdPhoneRegex.test(input) ||
          myPhoneRegex.test(input)
        );
      },
      {
        message: "ভ্যালিড ইমেইল এবং বাংলাদেশ মোবাইল নাম্বার প্রযোজ্য",
      }
    ),
});
