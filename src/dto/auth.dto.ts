import { z } from "zod/v4";

export const createUser = z.object({
  name: z.string().min(1, "le prénom est obligatoire").max(50),
  surname: z.string().min(1, "Le nom est obligatoire").max(50),
  email: z.email("Adresse mail invalide").min(1, "L'adresse mail est obligatoire").max(50).trim(),
  password: z.string().min(8, "L'adresse mail est obligatoire, 8 caractères minimum").max(50)
});

export const connectUser = z.object({
  email: z.email("Adresse mail invalide").min(1, "L'adresse mail est obligatoire").max(50).trim(),
  password: z.string().min(8, "L'adresse mail est obligatoire, 8 caractères minimum").max(50)
});

export type CreateUserDto = z.infer<typeof createUser>;
export type ConnectUserDto = z.infer<typeof connectUser>;