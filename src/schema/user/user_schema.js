import { z } from "zod";

export const user = z.object({
  name: z.string({error: "nome é obrigatório"}).trim().min(2, "nome muito curto").max(55, "nome muito longo"),
  email: z.string({error: "email é obrigatório"}).trim().email("formato inválido").max(254, "email muito longo"),
  password: z.string({error: "senha é obrigatória"}).min(8, "senha no mínimo 8 caracteres").max(128, "senha muito longa")
});

export const userLogin = z.object({
  email: z.string({error: "email é obrigatório"}).trim().email("formato inválido").max(254, "credenciais inválidas"),
  password: z.string({error: "senha é obrigatória"}).min(1, "senha é obrigatória").max(128, "credenciais inválidas")
});

export const passwordUpdate = z.object({
  passwordCurrent: z.string({error: "senha atual é obrigatório"}).min(8, "credencial inválida").max(128, "credencial inválida"),
  newPassword: z.string({error: "senha nova é obrigatória"}).min(8, "senha no mínimo 8 caracteres").max(128, "senha muito longa")
}).refine((data) => data.newPassword !== data.passwordCurrent, {
  message: "nova senha precisa ser diferente da atual",
  path: ["newPassword"]
});

export const emailUpdate = z.object({
  newEmail: z.string({error: "email novo é obrigatório"}).trim().email("formato inválido").max(254, "email muito longo")
});