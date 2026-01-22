import { describe, it, expect, vi } from 'vitest';
import { fetchUser } from './api';

describe('fetchUser', () => {
  it('【正常系】ユーザー情報を正しく取得できること', async () => {
    const mockUser = { id: 1, name: 'Tanaka' };
    
    // fetchのモック作成
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockUser,
    });

    const result = await fetchUser(1);
    expect(result).toEqual(mockUser);
  });

  it('【異常系】ユーザーが見つからない場合にエラーを投げること', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    await expect(fetchUser(999)).rejects.toThrow('User not found');
  });
});