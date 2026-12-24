import { ReactNode } from 'react';

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Wraps every occurrence of the given skills inside the text with an element,
 * leaving the rest of the text (including punctuation) untouched.
 */
const findSkillsAndChangeToReactElement = (
  title: string,
  findElement: string[],
  element?: 'span' | 'div' | 'p'
): ReactNode => {
  const HTMLElement = element || 'span';

  if (!findElement.length) {
    return title;
  }

  // Longest first, so that "Redux Toolkit" wins over "Redux"
  const pattern = [...findElement]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|');

  const parts = title.split(new RegExp(`(${pattern})`));

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <HTMLElement key={`${part}-${index}`}>{part}</HTMLElement> : part
      )}
    </>
  );
};

export default findSkillsAndChangeToReactElement;
