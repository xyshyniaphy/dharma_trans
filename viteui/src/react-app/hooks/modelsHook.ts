import { atom, useRecoilState } from 'recoil';
import { MODELS, OpenRouterModel } from './filterModels';

const modelsStateAtom = atom<OpenRouterModel[]>({
  key: 'modelsState',
  default: MODELS,
});

export const useModelsState = () => {
  return useRecoilState(modelsStateAtom);
};
