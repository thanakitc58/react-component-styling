import { css } from '@emotion/react';

export default function Button({ variant = "primary", size = "large", children, ...props }) {
  // ประกาศ CSS styles ด้วย CSS Prop
  const buttonStyles = css`
    border-radius: 4px;
    gap: 8px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 1;
    color: white;
    
    ${variant === "primary" && css`
      background: #074EE8;
    `}
    
    ${variant === "secondary" && css`
      background: #07A4E8;
    `}
    
    ${size === "large" && css`
      width: 171.18959045410156px;
      height: 50px;
      font-size: 16px;
      padding-right: 16px;
      padding-left: 16px;
    `}
    
    ${size === "medium" && css`
      width: 140px;
      height: 40px;
      font-size: 14px;
      padding-right: 12px;
      padding-left: 12px;
    `}
    
    ${size === "small" && css`
      width: 100px;
      height: 32px;
      font-size: 12px;
      padding-right: 8px;
      padding-left: 8px;
    `}
    
    &:hover {
      opacity: 0.9;
    }
    
    &:active {
      opacity: 0.8;
    }
  `;

  return (
    <button css={buttonStyles} {...props}>
      {children}
    </button>
  );
}

