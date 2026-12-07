import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_HOSPITAL_DATA } from '../data/defaultHospitalData.ts';
import type { HospitalContentState, IntegrationStatus } from '../types/hospital.ts';

interface HospitalDataContextValue {
  content: HospitalContentState;
  integrations: IntegrationStatus | null;
  isLoading: boolean;
  isSaving: boolean;
  saveError: string | null;
  saveContent: (nextContent: HospitalContentState) => Promise<boolean>;
  resetContent: () => Promise<boolean>;
  refreshData: () => Promise<void>;
}

const HospitalDataContext = createContext<HospitalDataContextValue | null>(null);

export function HospitalDataProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<HospitalContentState>(DEFAULT_HOSPITAL_DATA);
  const [integrations, setIntegrations] = useState<IntegrationStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    try {
      const [contentRes, intRes] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/integrations'),
      ]);
      if (contentRes.ok) {
        const data = (await contentRes.json()) as HospitalContentState;
        setContent(data);
      }
      if (intRes.ok) {
        const intData = (await intRes.json()) as IntegrationStatus;
        setIntegrations(intData);
      }
    } catch {
      // Fall back gracefully to default structured hospital data
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  const saveContent = useCallback(async (nextContent: HospitalContentState): Promise<boolean> => {
    setIsSaving(true);
    setSaveError(null);
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextContent),
      });
      if (!res.ok) {
        setSaveError('Unable to save hospital content changes.');
        return false;
      }
      const saved = (await res.json()) as HospitalContentState;
      setContent(saved);
      void refreshData();
      return true;
    } catch {
      setSaveError('Network error while saving content.');
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [refreshData]);

  const resetContent = useCallback(async (): Promise<boolean> => {
    return saveContent(DEFAULT_HOSPITAL_DATA);
  }, [saveContent]);

  return (
    <HospitalDataContext.Provider
      value={{
        content,
        integrations,
        isLoading,
        isSaving,
        saveError,
        saveContent,
        resetContent,
        refreshData,
      }}
    >
      {children}
    </HospitalDataContext.Provider>
  );
}

export function useHospitalData(): HospitalDataContextValue {
  const ctx = useContext(HospitalDataContext);
  if (!ctx) {
    throw new Error('useHospitalData must be used inside HospitalDataProvider');
  }
  return ctx;
}
