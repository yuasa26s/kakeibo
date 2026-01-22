'use client';

import { 
  Container, Heading, Table, Thead, Tbody, Tr, Th, Td, Spinner, Text, Box, 
  VStack, Input, Button, HStack, useToast 
} from '@chakra-ui/react';
import { useState } from 'react';
import useSWR, { mutate } from 'swr';
import { fetcher } from '../lib/fetcher';

export default function Home() {
  const { data, error, isLoading } = useSWR('http://localhost:3001/api/expenses', fetcher);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const toast = useToast();

  const handleAdd = async () => {
    const payload = {
      title,
      amount: Number(amount),
      category: 'food', // 固定値
      date: new Date().toISOString().split('T')[0]
    };

    const res = await fetch('http://localhost:3001/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setTitle(''); setAmount('');
      mutate('http://localhost:3001/api/expenses'); // データを再取得して更新
      toast({ title: "登録しました", status: "success" });
    } else {
      const errorData = await res.json();
      toast({ 
        title: "エラーが発生しました", 
        description: JSON.stringify(errorData.errors), 
        status: "error" 
      });
    }
  };

  if (error) return <Text color="red.500">読み込み失敗</Text>;
  if (isLoading) return <Spinner />;

  return (
    <Container maxW="container.md" py={10}>
      <VStack spacing={8} align="stretch">
        <Heading>家計簿アプリ</Heading>
        
        {/* 入力フォーム */}
        <HStack spacing={4} bg="gray.50" p={6} borderRadius="md">
          <Input placeholder="内容" value={title} onChange={(e) => setTitle(e.target.value)} bg="white" />
          <Input placeholder="金額" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} bg="white" />
          <Button colorScheme="blue" onClick={handleAdd} px={8}>追加</Button>
        </HStack>

        {/* テーブル表示（既存） */}
        <Box overflowX="auto" border="1px" borderColor="gray.200" borderRadius="md">
          <Table variant="simple">
            <Thead bg="gray.100"><Tr><Th>日付</Th><Th>内容</Th><Th isNumeric>金額</Th></Tr></Thead>
            <Tbody>
              {data?.map((ex: any) => (
                <Tr key={ex.id}><Td>{ex.date}</Td><Td>{ex.title}</Td><Td isNumeric>¥{ex.amount.toLocaleString()}</Td></Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      </VStack>
    </Container>
  );
}