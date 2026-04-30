import styled from "@emotion/styled";
import { UI_CONSTANTS } from "../constants";

const CarButton = styled.button<{ color?: "primary" | "disabled" }>(({ color = "primary" }) => ({
  border: "none",
  paddingBlock: "19px",
  paddingInline: "99px",
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.NORMAL,
  fontSize: UI_CONSTANTS.FONT_SIZES.XL,
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
  color: color === "primary" ? UI_CONSTANTS.COLORS.WHITE : UI_CONSTANTS.COLORS.TEXT_PRIMARY,
  background: color === "primary" ? UI_CONSTANTS.COLORS.PRIMARY : UI_CONSTANTS.COLORS.DISABLED,
  cursor: color === "primary" ? "default" : "not-allowed",
  "&:hover": {
    background: color === "primary" ? UI_CONSTANTS.COLORS.PRIMARY_HOVER : UI_CONSTANTS.COLORS.DISABLED_HOVER,
  },
  "&:active": {
    background: color === "primary" ? UI_CONSTANTS.COLORS.PRIMARY_ACTIVE : UI_CONSTANTS.COLORS.DISABLED_HOVER,
  },
  "&:disabled": {
    cursor: "not-allowed",
    opacity: 0.6,
  },
}));

export default CarButton;