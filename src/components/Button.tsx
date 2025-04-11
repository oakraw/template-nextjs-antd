"use client";

import React from "react";
import { Button as AntButton, ButtonProps as AntButtonProps } from "antd";

export interface ButtonProps extends AntButtonProps {
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ fullWidth = false, children, style, ...props }) => {
  return (
    <AntButton
      {...props}
      style={{
        width: fullWidth ? "100%" : undefined,
        ...style,
      }}
    >
      {children}
    </AntButton>
  );
};

export default Button;
