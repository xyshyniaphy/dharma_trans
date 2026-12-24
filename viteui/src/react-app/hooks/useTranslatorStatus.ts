import { useAtom } from 'jotai';
import { translatorStatusState } from '../state/translatorStatusState';

export interface TranslatorStatus {
  status: string;
  isProcessing: boolean;
  showConfigModal: boolean;
  // showLeftPanel: boolean; // Removed showLeftPanel
  showThinking: boolean;
}

export const useTranslatorStatus = (): [TranslatorStatus, (status: Partial<TranslatorStatus>) => void] => {
  const [status, setStatus] = useAtom(translatorStatusState);

  const updateStatus = (newStatus: Partial<TranslatorStatus>) => {
    setStatus(prev => ({
      ...prev,
      ...newStatus
    }));
  };

  return [status, updateStatus];
};
