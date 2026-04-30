import React, { FC, memo } from "react";
import styled from "@emotion/styled";
import { UI_CONSTANTS } from "../constants";
import { keyframes } from "@emotion/react";

// Нагло украдено с какого-то индусского сайта

const spin = keyframes({
  "0%": {
    transform: "rotate(0deg)",
  },
  "100%": {
    transform: "rotate(360deg)",
  },
});

const LoadingContainer = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: UI_CONSTANTS.SPACING.XL,
  gap: UI_CONSTANTS.SPACING.MD,
});

const Spinner = styled.div({
  width: "40px",
  height: "40px",
  border: `4px solid ${UI_CONSTANTS.COLORS.BORDER}`,
  borderTop: `4px solid ${UI_CONSTANTS.COLORS.PRIMARY}`,
  borderRadius: "50%",
  animation: `${spin} 1s linear infinite`,
});

const LoadingText = styled.div({
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  color: UI_CONSTANTS.COLORS.TEXT_SECONDARY,
});

interface LoadingProps {
  message?: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

const Loading: FC<LoadingProps> = ({
  message = "Загрузка...",
  size = "medium",
  className,
}) => {
  const spinnerSize = {
    small: "24px",
    medium: "40px",
    large: "56px",
  }[size];

  return (
    <LoadingContainer className={className}>
      <Spinner style={{ width: spinnerSize, height: spinnerSize }} />
      <LoadingText>{message}</LoadingText>
    </LoadingContainer>
  );
};

export default Loading;
