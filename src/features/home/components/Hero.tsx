"use client";

import React from "react";
import { Typography, Space } from "antd";
import { Button } from "@/components";

const { Title, Paragraph } = Typography;

export const Hero: React.FC = () => {
  return (
    <div style={{ textAlign: "center", padding: "64px 24px" }}>
      <Space direction="vertical" size="large">
        <Title>Welcome to Next.js Ant Design Template</Title>
        <Paragraph style={{ fontSize: 18 }}>
          A modern, feature-rich starter template for building
          <br />
          production-ready React applications
        </Paragraph>
        <Space>
          <Button type="primary" size="large">
            Get Started
          </Button>
          <Button size="large">Documentation</Button>
        </Space>
      </Space>
    </div>
  );
};

export default Hero;
