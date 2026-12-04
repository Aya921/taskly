export type SignupRequestDTO = {
  email: string;
  password: string;
  data: {
    name: string;
    jobTitle?: string;
  };
};
