import { client } from '../utils/fetchClient'; // або твій клієнт запитів з posts.ts / comments.ts
import { User } from '../types/User';

export const getUsers = () => {
  return client.get<User[]>('/users');
};
