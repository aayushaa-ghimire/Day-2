export type UserProfile = {
  name: string;
  role: string;
};

export const DEMO_USER: Record<"developer" , UserProfile> = {
  developer: {
    name: "Aayusha",
    role: "Developer",
  },
 
};
