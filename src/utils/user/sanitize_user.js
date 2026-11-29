import argon2 from "argon2";

export const PASSWORDCONFIG = {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1
}

export const DUPLICATE_EMAIL = [{
  field: "email",
  infromation: "email já está cadastrado. Tente com um novo email"
}]