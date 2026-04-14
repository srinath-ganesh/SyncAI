import { z } from "zod";

// Zod Schema for Type Safety
export const ProfileSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string(),
  university_name: z.string().nullable().optional(),
  major: z.string().nullable().optional(),
  academic_year: z
    .enum(["Freshman", "Sophomore", "Junior", "Senior", "Graduate"])
    .nullable()
    .optional(),
  student_id: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  profile_image_url: z.string().url().nullable().optional(),
  created_at: z.string(),
  is_active: z.boolean(),
  last_login: z.string().nullable().optional(),
  mobile_push_token: z.string().nullable().optional(),
  timezone: z.string().nullable().optional(),
  // Added semester fields
  semester_start_date: z.string().nullable().optional(),
  semester_end_date: z.string().nullable().optional(),
  current_semester: z.string().nullable().optional(),
});

export type Profile = z.infer<typeof ProfileSchema>;
