import { atom, useAtom } from 'jotai';
import { MODELS, OpenRouterModel } from './filterModels';

const modelsStateAtom = atom<OpenRouterModel[]>(MODELS);

export const useModelsState = () => {
  return useAtom(modelsStateAtom);
};
