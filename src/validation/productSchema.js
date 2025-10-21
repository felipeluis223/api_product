import { z } from "zod"; // Lib de validação

export const productCreateSchema = z.object({
    name: z.string()
        .trim()
        .min(3, 'O nome deve conter pelo menos 3 caracteres.')
        .max(80, 'O nome deve conter no máximo 80 caracteres'),
    price_cents: z.number()
        .int('O preço deve ser em inteiro')
        .min(100, 'O preço deve ser no minimo 100')
        .max(1_000_000, "Máximo é 1.000.000"),
    published: z.boolean().default(false)
});