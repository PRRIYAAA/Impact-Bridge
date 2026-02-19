import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Innovation {
  id: string;
  title: string;
  sector: 'Healthcare' | 'Agriculture';
  stage: 'Concept' | 'Implemented';
  problemStatement: string;
  solutionDescription: string;
  evidence?: string;
  location: string;
  fundingRequirement: string;
  contactName: string;
  email: string;
  verificationStatus: 'Pending' | 'Verified';
  submittedAt: Date;
}

export interface Partner {
  id: string;
  institutionName: string;
  type: 'Government' | 'NGO' | 'Research' | 'Funder';
  sectorFocus: string;
  geographicFocus: string;
  collaborationType: string;
  contactPerson: string;
  email: string;
  submittedAt: Date;
}

interface DataContextType {
  innovations: Innovation[];
  partners: Partner[];
  addInnovation: (innovation: Omit<Innovation, 'id' | 'verificationStatus' | 'submittedAt'>) => string;
  addPartner: (partner: Omit<Partner, 'id' | 'submittedAt'>) => string;
  updateInnovationStatus: (id: string, status: 'Pending' | 'Verified') => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [innovations, setInnovations] = useState<Innovation[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);

  const addInnovation = (innovation: Omit<Innovation, 'id' | 'verificationStatus' | 'submittedAt'>) => {
    const id = `INN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newInnovation: Innovation = {
      ...innovation,
      id,
      verificationStatus: 'Pending',
      submittedAt: new Date(),
    };
    setInnovations(prev => [...prev, newInnovation]);
    return id;
  };

  const addPartner = (partner: Omit<Partner, 'id' | 'submittedAt'>) => {
    const id = `PART-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newPartner: Partner = {
      ...partner,
      id,
      submittedAt: new Date(),
    };
    setPartners(prev => [...prev, newPartner]);
    return id;
  };

  const updateInnovationStatus = (id: string, status: 'Pending' | 'Verified') => {
    setInnovations(prev =>
      prev.map(inn => (inn.id === id ? { ...inn, verificationStatus: status } : inn))
    );
  };

  return (
    <DataContext.Provider
      value={{
        innovations,
        partners,
        addInnovation,
        addPartner,
        updateInnovationStatus,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
