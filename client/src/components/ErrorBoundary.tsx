import { Component, ErrorInfo, ReactNode } from "react";
import styled from "@emotion/styled";
import { UI_CONSTANTS, MESSAGES } from "../constants";

// Нагло украдено откуда-то

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

const ErrorContainer = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "200px",
  padding: UI_CONSTANTS.SPACING.XL,
  textAlign: "center",
});

const ErrorTitle = styled.h2({
  color: UI_CONSTANTS.COLORS.ERROR,
  fontSize: UI_CONSTANTS.FONT_SIZES.LG,
  marginBottom: UI_CONSTANTS.SPACING.MD,
});

const ErrorMessage = styled.p({
  color: UI_CONSTANTS.COLORS.TEXT_SECONDARY,
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  marginBottom: UI_CONSTANTS.SPACING.LG,
});

const RetryButton = styled.button({
  padding: `${UI_CONSTANTS.SPACING.SM} ${UI_CONSTANTS.SPACING.LG}`,
  backgroundColor: UI_CONSTANTS.COLORS.PRIMARY,
  color: UI_CONSTANTS.COLORS.WHITE,
  border: "none",
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
  fontSize: UI_CONSTANTS.FONT_SIZES.SM,
  "&:hover": {
    backgroundColor: UI_CONSTANTS.COLORS.PRIMARY_HOVER,
  },
});

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <ErrorContainer>
          <ErrorTitle>Что-то пошло не так</ErrorTitle>
          <ErrorMessage>
            Произошла неожиданная ошибка. Пожалуйста, попробуйте обновить
            страницу.
          </ErrorMessage>
          <RetryButton onClick={this.handleRetry}>
            Попробовать снова
          </RetryButton>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
