import { css } from '@emotion/react';
import alert1 from '../assets/alert1.svg';
import alert2 from '../assets/alert2.svg';
import alert3 from '../assets/alert3.svg';
import alert4 from '../assets/alert4.svg';

export default function Alert({ type = "error", children, ...props }) {
  // กำหนด icon และ background color ตาม type
  const alertConfig = {
    error: {
      icon: alert1,
      background: '#F9C8C8',
    },
    warning: {
      icon: alert2,
      background: '#F9D9C8',
    },
    info: {
      icon: alert3,
      background: '#F9EBC8',
    },
    success: {
      icon: alert4,
      background: '#CEF7CD',
    },
  };

  const config = alertConfig[type] || alertConfig.error;

  // ประกาศ CSS styles ด้วย CSS Prop
  const alertStyles = css`
    width: 650px;
    height: 55px;
    background: ${config.background};
    border-radius: 10px;
    display: flex;
    align-items: center;
    padding: 16px 16px 16px 20px;
    gap: 15px;
    opacity: 1;
  `;

  const iconStyles = css`
    width: 24px;
    height: 24px;
    opacity: 1;
    flex-shrink: 0;
  `;

  const textStyles = css`
    color: #444444;
    font-family: Kanit, sans-serif;
    font-weight: 700;
    font-style: normal;
    font-size: 20px;
    line-height: 100%;
    letter-spacing: 0px;
    margin: 0;
    flex: 1;
    text-align: left;
  `;

  return (
    <div css={alertStyles} {...props}>
      <img src={config.icon} alt={`${type} icon`} css={iconStyles} />
      <p css={textStyles}>{children}</p>
    </div>
  );
}
