import { z } from "zod";

export const user = z.object({
  name: z.string({error: "nome é obrigatório"}).trim().min(2, "nome muito curto").max(55, "nome muito longo"),
  email: z.string({error: "email é obrigatório"}).trim().email("formato inválido").max(254, "email muito longo"),
  password: z.string({error: "senha é obrigatória"}).min(8, "senha no mínimo 8 caracteres").max(128, "senha muito longa")
});

export const userLogin = z.object({
  email: z.string({error: "email é obrigatório"}).trim().email("formato inválido").max(254, "credenciais inválidas"),
  password: z.string({error: "senha é obrigatória"}).min(1, "senha é obrigatória").max(128, "credenciais inválidas")
})