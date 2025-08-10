import { z } from "zod";

export const sendSmsValidationSchema = z.object({
  phone: z
    .string({
      required_error: "মোবাইল নাম্বার প্রযোজ্য",
      invalid_type_error: "শুধুমাত্র স্ট্রিং প্রযোজ্য",
    })
    .refine(
      (value) => {
        const input = value.trim().replace(/[\s\-]/g, "");

        const bdPhoneRegex = /^(?:\+?88|0)?1[3-9]\d{8}$/;

        return bdPhoneRegex.test(input);
      },
      {
        message: "ভ্যালিড বাংলাদেশ মোবাইল নাম্বার দিন (যেমনঃ 017xxxxxxxx)",
      }
    ),
  content: z
    .string({
      required_error: "ম্যাসেজ প্রযোজ্য",
    })
    .min(10, "ম্যাসেজ কমপক্ষে ১০ অক্ষরের হতে হবে")
    .max(300, "ম্যাসেজ সর্বোচ্চ ৩০০ অক্ষরের হতে পারবে"),
});
