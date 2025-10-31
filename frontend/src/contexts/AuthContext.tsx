import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, School } from '../types';

interface AuthContextType {
  user: User | null;
  school: School | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'teacher@moi.ac.ke',
    name: 'Jane Wanjiku',
    role: 'teacher',
    schoolId: 'school1',
    subjects: ['mathematics', 'physics']
  },
  {
    id: '2',
    email: 'student@moi.ac.ke',
    name: 'John Kimani',
    role: 'student',
    schoolId: 'school1',
    classId: 'form4a'
  },
  {
    id: '3',
    email: 'principal@moi.ac.ke',
    name: 'Dr. Mary Njeri',
    role: 'principal',
    schoolId: 'school1'
  }
];

const mockSchools: School[] = [
  {
    id: 'school1',
    name: 'Moi High School Kabarak',
    county: 'Nakuru',
    type: 'public',
    students: 850,
    teachers: 45,
    established: '1978'
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [school, setSchool] = useState<School | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      const foundSchool = mockSchools.find(s => s.id === foundUser.schoolId);
      setSchool(foundSchool || null);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    setSchool(null);
  };

  return (
    <AuthContext.Provider value={{ user, school, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}