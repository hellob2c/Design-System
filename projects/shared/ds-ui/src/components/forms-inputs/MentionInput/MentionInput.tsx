'use client';
import React, { useState } from 'react';
import styles from './MentionInput.module.css';

export interface MentionUser {
  id: string;
  name: string;
  role: string;
}

export interface MentionInputProps {
  users?: MentionUser[];
  placeholder?: string;
  onSend?: (text: string) => void;
}

export const MentionInput: React.FC<MentionInputProps> = ({
  users = [
    { id: '1', name: 'Jai Sharma', role: 'Plant Head' },
    { id: '2', name: 'Vikram Kumar', role: 'Shift Lead' },
    { id: '3', name: 'Manish Dubey', role: 'Safety Inspector' }
  ],
  placeholder = 'Type @ to mention someone...',
  onSend
}) => {
  const [text, setText] = useState('Hey @Jai, please check the furnace telemetry');
  const [showPopup, setShowPopup] = useState(false);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setShowPopup(val.endsWith('@'));
  };

  const insertMention = (user: MentionUser) => {
    setText((prev) => prev.replace(/@$/, '@' + user.name + ' '));
    setShowPopup(false);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        <textarea
          className={styles.textarea}
          rows={3}
          value={text}
          onChange={handleInput}
          placeholder={placeholder}
        />
        {showPopup && (
          <div className={styles.popup}>
            <div className={styles.popupHeader}>Mention Team Member</div>
            {users.map(u => (
              <div key={u.id} className={styles.userRow} onClick={() => insertMention(u)}>
                <span className={styles.userName}>@{u.name}</span>
                <span className={styles.userRole}>{u.role}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        className={styles.sendBtn}
        onClick={() => {
          onSend?.(text);
          setText('');
        }}
      >
        Send Note
      </button>
    </div>
  );
};
