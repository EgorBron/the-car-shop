import styled from "@emotion/styled";
import { UI_CONSTANTS } from "../constants";

const CarImage = styled.img<{ isMainPage: boolean, "aria-disabled": boolean }>(({ isMainPage, "aria-disabled": ariaDisabled }) => ({
  width: isMainPage ? "100%" : "inherit",
  overflowY: "hidden",
  border: `1px solid ${UI_CONSTANTS.COLORS.BORDER}`,
  borderTopLeftRadius: UI_CONSTANTS.BORDER_RADIUS.MD,
  borderTopRightRadius: UI_CONSTANTS.BORDER_RADIUS.MD,
  borderBottomLeftRadius: isMainPage ? "0px" : UI_CONSTANTS.BORDER_RADIUS.MD,
  borderBottomRightRadius: isMainPage ? "0px" : UI_CONSTANTS.BORDER_RADIUS.MD,
  display: "block",
  userSelect: "none",
  userDrag: "none",
  WebkitUserSelect: "none",
  MozUserSelect: "none",
  WebkitUserDrag: "none",
  MozUserDrag: "none",
  opacity: ariaDisabled ? "30%" : "100%",
}));

export default CarImage;