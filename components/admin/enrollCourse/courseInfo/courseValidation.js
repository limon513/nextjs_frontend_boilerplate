const { z } = require("zod");

export const enrollCourseValidationSchema = z.object({
  catagory: z.string().min(1, "ক্যাটাগরি নির্বাচন আবশ্যক"),
  subCategory: z.string().min(1, "সাব ক্যাটাগরি নির্বাচন আবশ্যক"),
  course: z.string().min(1, "কোর্স নির্বাচন করুন"),
});
