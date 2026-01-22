export interface User {
  id: number;
  name: string;
}

/**
 * ユーザー情報を取得する関数
 * @param id ユーザーID
 */
export const fetchUser = async (id: number): Promise<User> => {
  const response = await fetch(`https://api.example.com/users/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found');
    }
    throw new Error('Network Error');
  }

  return (await response.json()) as User;
};
