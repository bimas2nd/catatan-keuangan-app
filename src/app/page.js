'use client'; // Ini penting agar kita bisa menggunakan hooks seperti useState

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Home() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function getTransactions() {
      const { data, error } = await supabase.from('transactions').select('*');
      if (error) {
        console.error('Error fetching transactions:', error);
      } else {
        setTransactions(data);
      }
    }

    getTransactions();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Data Transaksi:</h1>
      <pre className="mt-4 p-4 bg-gray-100 rounded">
        {JSON.stringify(transactions, null, 2)}
      </pre>
    </main>
  );
}