import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('auratrust_users');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('auratrust_users', JSON.stringify(mockUsers));
    return mockUsers;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('auratrust_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('auratrust_logged_in') === 'true';
  });

  // Sync users list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('auratrust_users', JSON.stringify(users));
  }, [users]);

  // Sync session details
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('auratrust_current_user', JSON.stringify(currentUser));
      localStorage.setItem('auratrust_logged_in', 'true');
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem('auratrust_current_user');
      localStorage.setItem('auratrust_logged_in', 'false');
      setIsLoggedIn(false);
    }
  }, [currentUser]);

  const login = (email, password, role) => {
    if (!email || !password) return { success: false, message: "Please fill in all fields" };
    
    // Check if user exists in the local database
    let existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (existingUser) {
      // If user exists but role does not match, we can either switch the role or update it
      // Standard flow is to check if role matches or just let them log in as that user
      if (existingUser.role !== role) {
        // Update role if they wanted to switch for testing, or just use existing role
        existingUser = { ...existingUser, role };
        setUsers(prev => prev.map(u => u.id === existingUser.id ? existingUser : u));
      }
      
      if (!existingUser.active) {
        return { success: false, message: "Your account is currently deactivated. Please contact support." };
      }
      
      setCurrentUser(existingUser);
      return { success: true, user: existingUser };
    } else {
      // Create new user automatically (as per single login requirement accepting any non-empty credential)
      const newUser = {
        id: `cust-${Date.now()}`,
        name: email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' '),
        email: email,
        phone: "+91 99999 88888",
        role: role,
        kycStatus: role === 'admin' ? 'Approved' : 'Pending',
        address: "AuraTrust Registered Residence",
        dob: "1995-01-01",
        password: password,
        active: true
      };
      
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      return { success: true, user: newUser };
    }
  };

  const register = (name, email, password, phone, role) => {
    if (!name || !email || !password || !phone) {
      return { success: false, message: "Please fill in all details" };
    }

    const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
      return { success: false, message: "Email is already registered" };
    }

    const newUser = {
      id: role === 'admin' ? `admin-${Date.now()}` : `cust-${Date.now()}`,
      name,
      email,
      phone,
      role,
      kycStatus: role === 'admin' ? 'Approved' : 'Pending',
      address: "AuraTrust Premium Suite residence, 12th Avenue",
      dob: "1995-01-01",
      password,
      active: true
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedProfile) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedProfile };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
  };

  // Admin features for changing user status
  const toggleUserStatus = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const updated = { ...u, active: !u.active };
        if (currentUser && currentUser.id === userId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return u;
    }));
  };

  const addUser = (userObj) => {
    const newUser = {
      id: userObj.role === 'admin' ? `admin-${Date.now()}` : `cust-${Date.now()}`,
      kycStatus: 'Pending',
      active: true,
      ...userObj
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      isLoggedIn, 
      users, 
      login, 
      register, 
      logout, 
      updateProfile,
      toggleUserStatus,
      addUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
