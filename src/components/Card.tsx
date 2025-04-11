"use client";

import React from "react";
import { Card as AntCard, CardProps as AntCardProps } from "antd";

export interface CardProps extends AntCardProps {
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({ elevated = false, children, style, ...props }) => {
  return (
    <AntCard
      {...props}
      style={{
        boxShadow: elevated ? "0 4px 12px rgba(0,0,0,0.1)" : undefined,
        ...style,
      }}
    >
      {children}
    </AntCard>
  );
};

export default Card;
