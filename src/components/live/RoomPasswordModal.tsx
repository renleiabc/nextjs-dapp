'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button, Input } from 'antd';
import type { InputRef } from 'antd';
import { useTranslations } from 'next-intl';

interface RoomPasswordModalProps {
  visible: boolean;
  onConfirm: (password: string) => void;
  onCancel: () => void;
}

const RoomPasswordModal: React.FC<RoomPasswordModalProps> = ({ visible, onConfirm, onCancel }) => {
  const [password, setPassword] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<InputRef | null>>(Array(6).fill(null));
  const t = useTranslations('live');
  useEffect(() => {
    if (visible) {
      inputRefs.current[0]?.focus();
    }
  }, [visible]);

  const handleInputChange = (index: number, value: string) => {
    const new_password = [...password];
    new_password[index] = value;
    setPassword(new_password);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleConfirm = async () => {
    const fullPassword = password.join('');
    if (!fullPassword.trim()) {
      return;
    }
    setLoading(true);
    try {
      onConfirm(fullPassword);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setPassword(['', '', '', '', '', '']);
    onCancel();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !(e.target as HTMLInputElement).value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="password-modal">
      <div
        style={{
          width: '572px',
          height: '374px',
          borderRadius: '30px',
          backgroundColor: '#D9D9D9',
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <h3
          style={{
            color: '#333',
            textAlign: 'center',
            fontFamily: 'PingFang SC',
            fontSize: 28,
            fontStyle: 'normal',
            fontWeight: 500,
            lineHeight: '30px',
            letterSpacing: '1.2px',
            marginBottom: '30px'
          }}
        >
          {t('t28')}
        </h3>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginLeft: '10px',
            alignItems: 'center',
            marginTop: '50px'
          }}
        >
          {password.map((pw, index) => (
            <div key={index} className="relative">
              <Input
                type="text"
                maxLength={1}
                value={pw}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyUp={(e) => handleKeyPress(e, index)}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                style={{
                  width: '72px',
                  height: '84px',
                  flexShrink: 0,
                  borderRadius: '15px',
                  backgroundColor: '#F4F5F7',
                  border: 'none',
                  marginRight: '15px',
                  fontSize: '24px',
                  textAlign: 'center',
                  outline: 'none',
                  color: '#172B4D'
                }}
              />
              {/* 焦点下划线 */}
              <div
                style={{
                  width: '42px',
                  height: '2.585px',
                  borderRadius: '1px',
                  backgroundColor: '#3F7FFE',
                  position: 'absolute',
                  bottom: 8,
                  transform: 'translateX(30%)',
                  display: 'block'
                }}
              />
            </div>
          ))}
        </div>
        <Button
          type="primary"
          onClick={handleConfirm}
          loading={loading}
          disabled={!password.every((p) => p !== '')}
          style={{
            width: '512px',
            height: '60px',
            borderRadius: '12px',
            backgroundColor: '#3F7FFE',
            fontSize: '18px',
            marginTop: '50px',
            border: 'none'
          }}
        >
          <span
            style={{
              color: '#FFF',
              textAlign: 'center',
              fontFamily: 'PingFang SC',
              fontSize: 24,
              fontStyle: 'normal',
              fontWeight: 500,
              lineHeight: 20, // 83.333%
              letterSpacing: -0.2
            }}
          >
            {t('t29')}
          </span>
        </Button>
      </div>
    </div>
  );
};

export default RoomPasswordModal;
