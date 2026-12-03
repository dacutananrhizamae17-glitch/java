// AppContext.js
// Global state for the whole app (Context API).
// Any screen can read and update this data with useContext(AppContext),
// so nothing is passed down through props.

import React, { createContext, useState, useCallback, useMemo } from 'react';
import { Platform } from 'react-native';

export const colors = {
  paper: '#EDEFF3',
  card: '#F8F9FB',
  ink: '#1B2340',
  softInk: '#4A5578',
  rule: '#C6CCDA',
  seal: '#B23A48',
};

export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'serif',
});

// Ink colors the user can pick from in the Settings tab
export const INKS = [
  { id: 'indigo', label: 'Indigo', color: '#1B2340' },
  { id: 'sumi', label: 'Sumi', color: '#2B2B2B' },
  { id: 'crimson', label: 'Crimson', color: '#B23A48' },
  { id: 'forest', label: 'Forest', color: '#2F5D50' },
];

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Shared data
  const [profile, setProfile] = useState({
    name: 'Melben',
    phrase: 'Slow hands, steady lines',
    ink: INKS[0].color,
    italic: true,
  });
  const [sheets, setSheets] = useState(0);

  // Loading / error state: 'idle' | 'saving' | 'saved' | 'error'
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Simulates saving: shows "Saving..." for 1 second, then applies the data
  const saveProfile = useCallback((next) => {
    if (!next.name.trim() || !next.phrase.trim()) {
      setErrorMessage('Name and practice phrase cannot be empty.');
      setStatus('error');
      return;
    }
    setErrorMessage('');
    setStatus('saving');
    setTimeout(() => {
      setProfile({
        ...next,
        name: next.name.trim(),
        phrase: next.phrase.trim(),
      });
      setStatus('saved');
    }, 1000);
  }, []);

  const resetStatus = useCallback(() => {
    setStatus('idle');
    setErrorMessage('');
  }, []);

  const finishSheet = useCallback(() => setSheets((n) => n + 1), []);
  const resetSheets = useCallback(() => setSheets(0), []);

  const value = useMemo(
    () => ({
      profile,
      sheets,
      status,
      errorMessage,
      saveProfile,
      resetStatus,
      finishSheet,
      resetSheets,
    }),
    [profile, sheets, status, errorMessage, saveProfile, resetStatus, finishSheet, resetSheets]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
