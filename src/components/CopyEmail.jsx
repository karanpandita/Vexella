import { useState } from 'react';
import { EMAIL } from '../constants';

export default function CopyEmail() {
  const [label, setLabel] = useState('Copy email address');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel('Copied');
    } catch {
      setLabel('Select the address to copy it');
    }
    setTimeout(() => setLabel('Copy email address'), 2500);
  };

  return (
    <button type="button" className="button button-line" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
