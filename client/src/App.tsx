import React, { memo } from "react";
import { Global } from "@emotion/react";
import Cars from "./pages/Cars/Cars";
import { GLOBAL_STYLES } from "./styles/global.styles";
import { BrowserRouter, Route, Routes } from "react-router";
import Header from "./components/Header";
import Favorites from "./pages/Favorites/Favorites";
import ErrorBoundary from "./components/ErrorBoundary";
import styled from "@emotion/styled";
import { ROUTES, UI_CONSTANTS } from "./constants";

const AppContainer = styled.div({
  minHeight: "100vh",
});

const MainContent = styled.div({
  marginInline: "36px",
  marginBlock: UI_CONSTANTS.SPACING.LG,
});

const App: React.FC = memo(() => {
  return (
    <ErrorBoundary>
      <AppContainer>
        <BrowserRouter>
          <Header />
          <MainContent>
            <Routes>
              <Route path={ROUTES.HOME} element={<Cars />} />
              <Route path={ROUTES.FAVORITES} element={<Favorites />} />
            </Routes>
          </MainContent>
        </BrowserRouter>
        <Global styles={GLOBAL_STYLES} />
      </AppContainer>
    </ErrorBoundary>
  );
});

export default App;
