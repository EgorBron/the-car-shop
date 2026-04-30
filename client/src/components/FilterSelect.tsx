import { FC } from "react";
import styled from "@emotion/styled";
import CenterFlex from "./CenterFlex";
import { SORT_OPTIONS, UI_CONSTANTS, ARIA_LABELS } from "../constants";

const StyledSelect = styled.select({
  WebkitAppearance: "none",
  MozAppearance: "none",
  appearance: "none",
  border: "none",
  padding: "8px 30px 8px 36px",
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
  lineHeight: 1,
  backgroundColor: UI_CONSTANTS.COLORS.WHITE,
  backgroundSize: "6px 6px, 6px 6px",
  backgroundRepeat: "no-repeat",
  backgroundOrigin: "content-box",
  height: "36px",
});

export interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const FilterSelect: FC<FilterSelectProps> = ({
  value,
  onChange,
  className,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <CenterFlex className={className}>
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
        }}>
        <img
          src="/sort.svg"
          alt="sort"
          style={{
            position: "absolute",
            left: "10px",
            width: "20px",
            height: "20px",
            pointerEvents: "none",
          }}
        />
        <StyledSelect
          value={value ?? SORT_OPTIONS[0].value}
          onChange={handleChange}
          aria-label={ARIA_LABELS.SORT_SELECT}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </StyledSelect>
      </div>
    </CenterFlex>
  );
};

export default FilterSelect;
