import { z } from "zod";

export const registerSchema = z.object({
    firstName: z.string()
        .trim()
        .min(1, "Le prénom est obligatoire.")
        // .max(100, "Le prénom est trop long."),

    lastName: z.string()
        .trim()
        .min(1, "Le nom est obligatoire.")
        .max(100, "Le nom est trop long."),

    email: z.string()
        .trim()
        .toLowerCase()
        .email("L'adresse email est invalide.")
        .max(255, "L'adresse email est trop longue."),

    password: z.string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .refine(
            (password) => Buffer.byteLength(password, "utf8") <= 72,
            "Le mot de passe ne doit pas dépasser 72 octets."
        ),

    confirmPassword: z.string()
        .min(1, "La confirmation du mot de passe est obligatoire.")

}).strict().refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Les deux mots de passe ne correspondent pas.",
        path: ["confirmPassword"]
    }
);

export type RegisterInput = z.infer<typeof registerSchema>;