import React from 'react';

export const TeaPassBrandMark = ({ size = 40, variant = 'gold', className = '' }) => {
  const isGold = variant === 'gold';
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: isGold
          ? 'linear-gradient(145deg, #0A5446 0%, #063C32 55%, #031F1A 100%)'
          : 'linear-gradient(145deg, #EAD39A 0%, #D6B46A 55%, #A9863D 100%)',
        boxShadow: isGold
          ? '0 8px 20px -6px rgba(3,31,26,0.45), inset 0 1px 0 rgba(240,223,176,0.35)'
          : '0 8px 20px -6px rgba(169,134,61,0.45), inset 0 1px 0 rgba(255,255,255,0.5)',
        border: isGold ? '1px solid rgba(214,180,106,0.4)' : '1px solid rgba(6,60,50,0.2)',
      }}
    >
      <svg
        width={Math.round(size * 0.58)}
        height={Math.round(size * 0.58)}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M9.5 7.5C9.5 6 11 5.4 11 3.6M14.5 7.5C14.5 6 16 5.4 16 3.6"
          stroke={isGold ? '#F0DFB0' : '#031F1A'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M5 10.5H19.5V16.8C19.5 20.5 16.5 23.5 12.8 23.5H11.7C8 23.5 5 20.5 5 16.8V10.5Z"
          fill={isGold ? '#D6B46A' : '#063C32'}
        />
        <path
          d="M19.5 12H21.8C23.5673 12 25 13.4327 25 15.2C25 16.9673 23.5673 18.4 21.8 18.4H19.5"
          stroke={isGold ? '#D6B46A' : '#063C32'}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M6.5 25.5H18"
          stroke={isGold ? '#F0DFB0' : '#031F1A'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
};
