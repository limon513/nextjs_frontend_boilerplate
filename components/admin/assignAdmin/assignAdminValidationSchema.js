import { z } from "zod";

export const assignAdminValidationSchema = z.object({
  newAdminId: z
    .string({
      required_error: "ম্যানেজার নির্বাচন করুন",
    })
    .uuid("ম্যানেজার নির্বাচন করুন"),
  branch: z.union([
    z.string().min(1, "ব্রাঞ্চ নির্বাচন করুন"),
    z.array(z.string()).min(1, "অন্তত একটি ব্রাঞ্চ নির্বাচন করুন"),
  ]),
});
