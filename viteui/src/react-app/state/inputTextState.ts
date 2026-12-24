import { atom } from 'jotai';

// I am creating a new Jotai atom to manage the global state of the input text.
// This will allow multiple components to share and update the input field's content.
export const inputTextState = atom<string>(''); // default value (aka initial value)
