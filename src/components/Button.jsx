// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Button({ variant = "primary" }) {
  const baseStyles = css({
    width: "171.19px",
    height: "50px",
    color: "white",  
    borderRadius: "4px",
    border: "none",
  });

  const variantStyles = {
    primary: css({
      backgroundColor: "#2176FF",
    }),
    secondary: css({
      backgroundColor: "#07A4E8",
    }),
  };

  const buttonStyles = css({
    ...baseStyles,
    ...variantStyles[variant],
  });

  return <button css={buttonStyles}>Large</button>;
}

export default Button;
