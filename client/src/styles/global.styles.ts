/// <reference types="@emotion/react/types/css-prop" />
import { UI_CONSTANTS } from "../constants";

export const GLOBAL_STYLES = {
  "*": {
    margin: 0,
    padding: 0,
    boxSizing: "border-box",
    fontFamily: "Inter, sans-serif",
  } as const,
  "html, body, #root": {
    height: "100%",
  },
  "body": {
    backgroundColor: UI_CONSTANTS.COLORS.WHITE,
    color: UI_CONSTANTS.COLORS.TEXT_PRIMARY,
    lineHeight: 1.5,
  },
  "button": {
    fontFamily: "inherit",
  },
  "input": {
    fontFamily: "inherit",
  },
  "select": {
    fontFamily: "inherit",
  },
};
