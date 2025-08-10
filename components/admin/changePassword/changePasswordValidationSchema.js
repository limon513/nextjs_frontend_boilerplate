const { z } = require("zod");

export const changePasswordValidationSchema = z.object({
  oldPassword: z
    .string()
    .min(6, { message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের ছিল" })
    .max(30, "পাসওয়ার্ড সর্বোচ্চ ৩০ অক্ষরের মধ্যে হবে ছিল"),
  newPassword: z
    .string()
    .min(6, { message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হবে" })
    .max(30, "পাসওয়ার্ড সর্বোচ্চ ৩০ অক্ষরের মধ্যে হবে"),
});
