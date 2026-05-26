export type UserId = string;

export type User = {
  id: UserId;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
};
