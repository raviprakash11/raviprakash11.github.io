import { Fragment, type ReactNode } from 'react';

/** "plain **bold** plain" -> React nodes */
export function rich(text: string): ReactNode {
  return text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}
