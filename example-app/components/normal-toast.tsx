import React, { createContext, type ReactNode, useCallback, useContext, useState } from 'react';
import { Text, View } from 'react-native';

type NormalToast = {
  id: string;
  message: string;
};

type NormalToastContextValue = {
  showNormalToast: (message: string) => void;
};

const NormalToastContext = createContext<NormalToastContextValue>({
  showNormalToast: () => {},
});

export function NormalToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<NormalToast[]>([]);

  const showNormalToast = useCallback((message: string) => {
    const toast = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      message,
    };

    setToasts((current) => [...current, toast]);

    setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== toast.id));
    }, 3000);
  }, []);

  return (
    <NormalToastContext.Provider value={{ showNormalToast }}>
      {children}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          top: 58,
          left: 0,
          right: 0,
          alignItems: 'center',
          zIndex: 999999,
        }}>
        {toasts.map((toast) => (
          <View
            key={toast.id}
            style={{
              width: '90%',
              maxWidth: 420,
              borderRadius: 16,
              backgroundColor: 'rgba(0, 122, 255, 0.92)',
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.24)',
              paddingHorizontal: 16,
              paddingVertical: 14,
              marginBottom: 10,
            }}>
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
              {toast.message}
            </Text>
            <Text style={{ color: '#EAF4FF', fontSize: 12, marginTop: 4 }}>
              Root overlay toast
            </Text>
          </View>
        ))}
      </View>
    </NormalToastContext.Provider>
  );
}

export function useNormalToast() {
  return useContext(NormalToastContext);
}
