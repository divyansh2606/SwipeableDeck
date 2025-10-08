// src/hooks/useUsers.ts
import { useState, useEffect } from 'react';

export interface User {
  name: { first: string; last: string };
  location: { city: string; country: string };
  picture: { large: string };
  login: { uuid: string };
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://randomuser.me/api/?results=10');
        const data = await res.json();
        setUsers(data.results);
      } catch (err) {
        setError('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
};
