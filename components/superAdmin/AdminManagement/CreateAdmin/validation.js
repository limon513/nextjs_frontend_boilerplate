import { z } from "zod";

export const createAdminValidationSchema = z.object({
  email: z
    .string({
      required_error: "ইমেইল ঠিকানা লিখতে হবে",
    })
    .email("ইমেইলটি সঠিক নয়"),
  phone: z
    .string({
      required_error: "মোবাইল নাম্বার লিখতে হবে",
    })
    .regex(/^(\+?88)?01[3-9]\d{8}$/, "সঠিক বাংলাদেশের নাম্বার লিখুন"),
  name: z
    .string()
    .min(3, "নাম কমপক্ষে ৩ অক্ষরের হতে হবে")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের মধ্যে হবে")
    .regex(
      /^[A-Za-z\s'-]+$/,
      "নামের মধ্যে শুধুমাত্র অক্ষর, স্পেস, হাইপেন এবং অ্যাপোস্ট্রফি হবে"
    ),
});
