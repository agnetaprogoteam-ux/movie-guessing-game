'use client';

import { useState } from 'react';
import styles from './SpellForm.module.css';

export default function SpellForm() {
  const [spell, setSpell] = useState<string>('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`You cast ${spell || 'a misterious spell'}`);
  }
  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="spell" className={styles.label}>
        Enter a spell:
      </label>
      <input
        className={styles.input}
        type="text"
        id="spell"
        value={spell}
        onChange={(e) => setSpell(e.target.value)}
        placeholder="e.g. Expelliarmus"
        required
      />
      <button className={styles.button} type="submit">
        Cast
      </button>
    </form>
  );
}
