
import { z } from 'zod';

export const creditCardFormSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email' }),
  cardNumber: z.string()
    .min(16, { message: 'Card number must be at least 16 digits' })
    .refine((val) => /^[\d\s]+$/.test(val), {
      message: 'Card number must contain only digits',
    }),
  expiryDate: z.string()
    .refine((val) => /^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(val), {
      message: 'Expiry date must be in MM/YY format',
    }),
  cvc: z.string()
    .min(3, { message: 'CVC must be at least 3 digits' })
    .max(4, { message: 'CVC must not exceed 4 digits' })
    .refine((val) => /^[0-9]+$/.test(val), {
      message: 'CVC must contain only digits',
    }),
});

export type CreditCardFormValues = z.infer<typeof creditCardFormSchema>;
