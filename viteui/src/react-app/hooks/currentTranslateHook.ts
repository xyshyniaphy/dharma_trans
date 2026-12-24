import { atom, useAtom } from 'jotai';
import { Translation } from '../interface/translation_interface';

export const currentTranslate = atom<Translation | undefined>(
  undefined,
);

export const useCurrentTranslate = () => {
  return useAtom(currentTranslate);
};
