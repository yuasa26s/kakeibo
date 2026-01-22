// frontend/src/lib/fetcher.ts
export const fetcher = (url: string) => 
  fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error('ネットワークエラーが発生しました');
    }
    return res.json();
  });