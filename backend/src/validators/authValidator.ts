import { z } from "zod";


// VALIDATION DES NOUVEAUX MOTS DE PASSE

export const passwordSchema = z.string()

    .min(
        15,
        "Le mot de passe doit contenir au moins 15 caractères."
    )

    .refine(
        (password) =>
            Buffer.byteLength(password, "utf8") <= 72,

        "Le mot de passe ne doit pas dépasser 72 octets."
    );


// VALIDATION DE L'INSCRIPTION

export const registerSchema = z.object({

    firstName: z.string()
        .trim()
        .min(1, "Le prénom est obligatoire.")
        .max(100, "Le prénom est trop long."),

    lastName: z.string()
        .trim()
        .min(1, "Le nom est obligatoire.")
        .max(100, "Le nom est trop long."),

    email: z.string()
        .trim()
        .toLowerCase()
        .email("L'adresse email est invalide.")
        .max(255),

    password: passwordSchema,

    confirmPassword: z.string()
        .min(1, "La confirmation est obligatoire.")

}).strict().refine(

    (data) => data.password === data.confirmPassword,

    {
        message: "Les deux mots de passe ne correspondent pas.",
        path: ["confirmPassword"]
    }
);


// VALIDATION DE LA CONNEXION

export const loginSchema = z.object({

    email: z.string()
        .trim()
        .toLowerCase()
        .email("L'adresse email est invalide.")
        .max(255),

    password: z.string()
        .min(1, "Le mot de passe est obligatoire.")
        .refine(
            (password) =>
                Buffer.byteLength(password, "utf8") <= 72,

            "Le mot de passe est trop long."
        )

}).strict();


// TYPES TYPESCRIPT

export type RegisterInput = z.infer<
    typeof registerSchema
>;

export type LoginInput = z.infer<
    typeof loginSchema
>;