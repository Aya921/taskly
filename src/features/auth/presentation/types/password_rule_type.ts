export type PasswordRule = {
  label: string;
  validate: (value: string) => boolean;
};

export const passwordRules: PasswordRule[] = [
  {
    label: "At least 8 characters",
    validate: (value: string) => value.length >= 8,
  },
  {
    label: "At least one uppercase, lowercase and digit",
    validate: (value: string) =>
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/.test(value),
  },
  {
    label: "One special character",
    validate: (value: string) => /[!@#$%^&*(),.?":{}|<>]/.test(value),
  },
];
