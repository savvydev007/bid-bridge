
import { z } from 'zod';

// Define the team member schema for the form
const teamMemberSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  title: z.string().optional(),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  department: z.string().optional(),
  role: z.string().optional(),
  bio: z.string().optional()
});

// Define the project schema
export const projectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  start_date: z.date().optional(),
  end_date: z.date().optional(),
  location: z.string().optional(),
  title: z.string().optional(),
  roles: z.string().optional(),
  duties: z.string().optional(),
  notes: z.string().optional(),
  teamMembers: z.array(teamMemberSchema).optional().default([])
});

export type TeamMemberFormValues = z.infer<typeof teamMemberSchema>;
