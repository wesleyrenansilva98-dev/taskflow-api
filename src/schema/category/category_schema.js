import { z } from "zod";

export const category = z.object({
  categoryname: z.string({error: "nome da categoria é obrigatório"}).trim().min(5, "nome muito curto minimo 5 caracteres").max(30, "nome muito longo maximo 30 caracteres")
})