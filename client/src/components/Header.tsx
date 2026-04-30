import { FC } from "react";
import styled from "@emotion/styled";
import CenterFlex from "./CenterFlex";
import { Link } from "react-router";
import { UI_CONSTANTS, ROUTES } from "../constants";

const HeaderContainer = styled.header({
  position: "sticky",
  top: 0,
  zIndex: 100000,
  background: UI_CONSTANTS.COLORS.WHITE,
  display: "flex",
  flexWrap: "wrap",
  padding: "1em",
  paddingInline: "36px",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: `1px solid ${UI_CONSTANTS.COLORS.BORDER}`,
});

const Logo = styled.div({
  margin: 0,
  padding: 0,
  textTransform: "uppercase",
  fontSize: UI_CONSTANTS.FONT_SIZES.LG,
  userSelect: "none",
  marginInlineEnd: UI_CONSTANTS.SPACING.XL,
});

const LogoPrimary = styled.span({
  color: "#6C47FF",
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.BOLD,
});

const LogoSecondary = styled.span({
  color: UI_CONSTANTS.COLORS.TEXT_PRIMARY,
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.LIGHT
});

const CatalogueLink = styled(Link)({
  border: "none",
  paddingBlock: UI_CONSTANTS.SPACING.SM,
  paddingInline: UI_CONSTANTS.SPACING.XL,
  fontWeight: "450",
  fontSize: "15px",
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
  backgroundColor: UI_CONSTANTS.COLORS.PRIMARY,
  color: UI_CONSTANTS.COLORS.WHITE,
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  gap: UI_CONSTANTS.SPACING.SM,
  "&:hover": {
    textDecoration: "underline"
  }
});

const ContactInfo = styled.div({
  display: "flex",
  alignItems: "center",
  gap: UI_CONSTANTS.SPACING.XL,
  flexWrap: "wrap",
  marginInlineEnd: "128px"
});

const PhoneLink = styled.a({
  textDecoration: "none",
  color: UI_CONSTANTS.COLORS.TEXT_PRIMARY,
  "&:hover": {
    textDecoration: "underline",
  }
});

const FavoritesLink = styled(Link)({
  textDecoration: "none",
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
  color: UI_CONSTANTS.COLORS.TEXT_PRIMARY,
  display: "flex",
  alignItems: "center",
  gap: UI_CONSTANTS.SPACING.MD,
  padding: UI_CONSTANTS.SPACING.SM,
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
  "&:hover": {
    textDecoration: "underline"
  }
});

const Header: FC = () => {
  return (
    <HeaderContainer>
      <CenterFlex style={{ flexGrow: 1 }}>
        <Logo>
          <LogoPrimary>КУПИ</LogoPrimary>
          <LogoSecondary>АВТО</LogoSecondary>
        </Logo>
        <CatalogueLink to={ROUTES.HOME}>
          <img src="/burger.svg" alt="" />
          Каталог
        </CatalogueLink>
      </CenterFlex>
      
      <ContactInfo>
        <span>Москва, Волгоградский пр-кт, 43, стр 1</span>
        <PhoneLink href="tel:+78005553535">
          +7 800 555 35 35
        </PhoneLink>
      </ContactInfo>
      
      <FavoritesLink to={ROUTES.FAVORITES}>
        <img src="/fav_set.svg" alt="Иконка избранного" />
        <span>Избранное</span>
      </FavoritesLink>
    </HeaderContainer>
  );
};

export default Header;
