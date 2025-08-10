const { z } = require("zod");

export const passOrOtpValidationSchema = z.object({
  passOrOtp: z
    .string()
    .min(6, { message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের প্রযোজ্য" })
    .max(30, "পাসওয়ার্ড সর্বোচ্চ ৩০ অক্ষরের মধ্যে প্রযোজ্য"),
});

export const onTimePasswordChangeValidationSchema = z.object({
  newPassword: z
    .string()
    .min(6, { message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের প্রযোজ্য" })
    .max(30, "পাসওয়ার্ড সর্বোচ্চ ৩০ অক্ষরের মধ্যে প্রযোজ্য"),
});
