// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import api from './axiosInstance';


function Protected({children}) {
  const { accessToken, refresh } = useAuth();
  useEffect(() => {
  if (!accessToken) refresh();
}, [accessToken, refresh]);

  if (!accessToken) return <div>Loading...</div>;
  return children;
}

function Profile() {
  const [profile, setProfile] = useState(null);
  useEffect(() => {
    api.get('/me').then(res => setProfile(res.data));
  }, []);
  return profile && <div>Hello, {profile.username}</div>;
}

function Login() {
  const {login} = useAuth();
  return (
    <form onSubmit={e=>{
      e.preventDefault();
      login(e.target.username.value, e.target.password.value);
    }}>
      <input name="username" required />
      <input name="password" type="password" required />
      <button type="submit">Login</button>
    </form>
  );
}

function Register() {
  // Similar to Login, post to /auth/register
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/me" element={<Protected><Profile /></Protected>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
