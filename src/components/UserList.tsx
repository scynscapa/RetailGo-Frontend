import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import api from './api';

export const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/api/v1/users');
                const data: User[] = response.data;
                console.log(response.data);
                setUsers(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchUsers();
    }, []);

    // if (loading) return <div>Loading...</div>;
    // if (error) return <div>Error: {error}</div>;

    return (
        <ul>
            {users.slice(0, 5).map(user => (
                <li key={user.UserName}>
                    <p>Username: {user.UserName}</p>
                    <p>First name: {user.FirstName}</p>
                    <p>Last name: {user.LastName}</p>
                    <p>Active: {user.Active}</p>
                    <p>Access Level: {user.AccessLevel}</p>
                    <br />
                </li>
            ))}
        </ul>
    );
};