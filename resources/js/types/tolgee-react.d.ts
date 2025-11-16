declare module '@tolgee/react' {
  import type React from 'react';
  export interface TProps {
    keyName?: string;
    defaultValue?: string;
    children?: string;
    params?: Record<string, any>;
  }
  export const T: React.FC<TProps>;
  export function useTranslate(): {
    t: (key: string, defaultValue?: string, params?: Record<string, any>) => string;
  };
  export function useTolgee(): {
    getLanguage: () => string;
    changeLanguage: (lang: string) => Promise<void>;
    setLanguage?: (lang: string) => void;
  };
}

