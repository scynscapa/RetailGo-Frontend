import React, { useState } from "react";
import api from "./api";

export const Login: React.FC = () => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const loginInfo = {
            username: username,
            password: password
        };

        try {
            // const response = await fetch('http://localhost:8080/public/login', {
            await api.post('/public/login', loginInfo);
            alert(`Logged in with username: ${loginInfo.username}`);

            // console.log(response.data);
        } catch (error) {
            console.error("API Error: ", error);
        }
        // }
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(loginInfo),
            //     // withCredentials: true,
            //     credentials: 'include',
            // });

        //     if (response.ok) {
        //         const data = await response.json();
        //         alert(`Logged in with username: ${data.username}`);
        //     }
        // } catch (err) {
        //     console.error('Error logging in', err);
        // }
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
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="password"
            />
            <button type="submit">Login</button>
        </form>
    )    
};

