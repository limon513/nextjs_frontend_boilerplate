import { z } from "zod";

export const rollNumberValidationSchema = z.object({
  roll: z
    .string()
    .min(6, { message: "রোল নাম্বার কমপক্ষে ৬ সংখ্যার হতে হবে" })
    .max(6, { message: "রোল নাম্বার সর্বোচ্চ ৬ সংখ্যার হতে পারে" })
    .regex(/^\d+$/, { message: "শুধুমাত্র নাম্বার দিন" }),
});

export const phoneNumberValidationSchema = z.object({
  phone: z
    .string({
      required_error: "মোবাইল নাম্বার লিখতে হবে",
    })
    .regex(
      /^01[3-9]\d{8}$/,
      "সঠিক বাংলাদেশের নাম্বার লিখুন 01XXXXXXXXX ফরম্যাটে"
    ),
});

export const admitNewStudentValidationSchema = z.object({
  name: z
    .string()
    .min(3, "নাম কমপক্ষে ৩ অক্ষরের হতে হবে")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের হতে পারে")
    .regex(/^[A-Za-z\s'-]+$/, "ভ্যালিড নাম দিন"),
  email: z.string().email("ইমেইল ভ্যালিড নয়।"),
  phone: z
    .string()
    .regex(/^(\+?88)?01[3-9]\d{8}$/, "সঠিক বাংলাদেশের নাম্বার লিখুন"),
  hsc: z
    .string({ required_error: "একটি ভ্যালিড এইচ এস সি ব্যাচ নির্বাচন করুন" })
    .min(1, "একটি ভ্যালিড এইচ এস সি ব্যাচ নির্বাচন করুন"),
  institution: z
    .string({ required_error: "আপনার কলেজের নাম লিখুন" })
    .min(2, "আপনার কলেজের নাম লিখুন"),
});
