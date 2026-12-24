// client/src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');

    // Fetch users from the backend
    useEffect(() => {
        fetch('/api/users')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error('Error fetching users:', err));
    }, []);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = { name, email, role };

        fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser),
        })
            .then(res => res.json())
            .then(data => {
                setUsers([...users, data]);
                setName('');
                setEmail('');
                setRole('');
            })
            .catch(err => console.error('Error adding user:', err));
    };

    return (
        <div className="app">
            <h1>User Management</h1>
            <form className="form-container" onSubmit={handleSubmit}>
                <input type="text" placeholder="New user name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="New user email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="">Select role</option>
                    <option value="Admin">Admin</option>
                    <option value="User">User</option>
                </select>
                <button type="submit">Add User</button>
            </form>
            <ul className="user-list">
                {users.map(user => (
                    <li key={user.id} className="user-item">
                        <span>{user.name} ({user.email}) - {user.role}</span>
                        <div className="edit-container">
                            <button>Edit</button>
                            <button>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;

