import React, { useState} from 'react';

export const AddUser: React.FC = () => {
    const [username, setUsername] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [active, setActive] = useState(false);
    const [accessLevel, setAccessLevel] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const newUser = { 
            username: username,
            firstName: firstName,
            lastName: lastName,
            password: password,
            accessLevel: accessLevel,
            active: active
        };

        try {
            const response = await fetch('http://localhost:8080/api/v1/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InNjeW5zY2FwYSIsImV4cCI6MTc4NDMxOTMwNX0.NrZKFU2U875X5Sj8BOivxHlI4lRIZkmP-n57VMDssy0'
                },
                body: JSON.stringify(newUser),
            });

            if (response.ok) {
                const data = await response.json();
                alert(`User created with username: ${data.username}`);
            }
        } catch (err) {
            console.error('Error creating user', err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Username"
            />
            <input 
                type="text" 
                value={firstName} 
                onChange={(e) => setFirstName(e.target.value)} 
                placeholder="First name"
            />
            <input 
                type="text" 
                value={lastName} 
                onChange={(e) => setLastName(e.target.value)} 
                placeholder="Last name"
            />
            <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="password"
            />
            <label>Select an access level:</label>
            <select id="access-level" name="access-level" onChange={(e) => setAccessLevel(e.target.value)}>
                <option value="0">User</option>
                <option value="1">Assistant Manager</option>
                <option value="2">Store Manager</option>
                <option value="3">District Manager</option>
                <option value="4">Developer</option>
            </select>
            <input 
                type="checkbox"  
                onChange={(e) => setActive(e.target.checked)} 
            />
            <button type="submit">Submit</button>
        </form>
    );
};