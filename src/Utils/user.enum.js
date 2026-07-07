import User from "../../DB/Models/user.model.js";
export const GenderEnum = {
  MALE: 0,
  FEMALE: 1,
};

export const RoleEnum = {
  ADMIN: 0,
  USER: 1,
};

export const ProviderEnum = {
  SYSTEM: 0,
  GOOGLE: 1,
};

export const signatureEnum = {
  ADMIN: "ADMIN",
  USER: "USER",
};

export const TokenTypeEnum = {
  Access: 0,
  Refresh: 1,
};

export const hashEnum = {
  BCRYPT: "bcrypt",
  ARGON2: "argon2",
};