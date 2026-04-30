import { ChangeEvent, FC } from "react";
import styled from "@emotion/styled";
import { css } from "@emotion/react";
import { UI_CONSTANTS, ARIA_LABELS } from "../constants";

const SearchContainer = styled.div({
  position: "relative",
  display: "inline-block",
  width: "100%",
});

const Input = styled.input({
  width: "445px",
  padding: "8px 44px 8px 12px",
  fontSize: UI_CONSTANTS.FONT_SIZES.SM,
  border: `1px solid ${UI_CONSTANTS.COLORS.BORDER}`,
  borderRadius: "6px",
  boxSizing: "border-box",
  outline: "none",
  "&:focus": {
    borderColor: UI_CONSTANTS.COLORS.PRIMARY,
    boxShadow: `0 0 0 2px ${UI_CONSTANTS.COLORS.PRIMARY}20`,
  },
});

const IconButton = styled.div({
  position: "absolute",
  right: "6px",
  top: "50%",
  transform: "translateY(-50%)",
  width: "24px",
  height: "24px",
  padding: UI_CONSTANTS.SPACING.XS,
  borderRadius: "6px",
  border: "none",
  background: UI_CONSTANTS.COLORS.PRIMARY,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
});

const SvgStyle = css({
  width: "16px",
  height: "16px",
  display: "block",
  fill: UI_CONSTANTS.COLORS.WHITE,
  pointerEvents: "none",
  userSelect: "none",
});

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

const SearchBox: FC<SearchBoxProps> = ({
  value,
  onChange,
  placeholder = "Найти авто",
  ariaLabel = ARIA_LABELS.SEARCH_INPUT,
  className,
}) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <SearchContainer className={className}>
      <Input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      <IconButton>
        <img src="/search.svg" alt="Иконка поиска" css={SvgStyle} />
      </IconButton>
    </SearchContainer>
  );
};

export default SearchBox;
