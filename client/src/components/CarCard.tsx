import { FC } from "react";
import styled from "@emotion/styled";
import { APP_CONFIG, UI_CONSTANTS, MESSAGES, ARIA_LABELS } from "../constants";
import CarImage from "./CarImage";
import CarDetail from "./CarDetail";
import CarButton from "./CarButton";
import favoritesStore from "../stores/favoritesStore";
import { observer } from "mobx-react-lite";
import { Car } from "../graphql/generated";

const Card = styled.div<{ isMainPage: boolean }>(({ isMainPage }) => ({
  width: isMainPage ? APP_CONFIG.CARD_WIDTH : "100%",
  marginBottom: isMainPage ? APP_CONFIG.CARD_PADDING_BOTTOM : UI_CONSTANTS.SPACING.MD,
  textAlign: "start",
  display: isMainPage ? "block" : "flex",
  flexDirection: isMainPage ? "column" : "row",
  flexWrap: isMainPage ? "nowrap" : "wrap",
  gap: isMainPage ? "0" : UI_CONSTANTS.SPACING.MD,
}));

const ImageWrap = styled.div<{ isMainPage: boolean }>(({ isMainPage }) => ({
  position: "relative",
  width: isMainPage ? "100%" : "auto",
  borderTopLeftRadius: UI_CONSTANTS.BORDER_RADIUS.MD,
  borderTopRightRadius: UI_CONSTANTS.BORDER_RADIUS.MD,
  borderBottomLeftRadius: isMainPage ? 0 : UI_CONSTANTS.BORDER_RADIUS.MD,
  borderBottomRightRadius: isMainPage ? 0 : UI_CONSTANTS.BORDER_RADIUS.MD,
  overflow: isMainPage ? "hidden" : "visible",
}));

const OutOfStockBadge = styled.div({
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: "translate(-50%, -50%)",
  background: UI_CONSTANTS.COLORS.BLACK,
  color: UI_CONSTANTS.COLORS.WHITE,
  padding: "15px 32px",
  whiteSpace: "nowrap",
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.MD,
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
  fontSize: UI_CONSTANTS.FONT_SIZES.LG,
  pointerEvents: "none",
  zIndex: 2,
});

const CarInfo = styled.div<{ isMainPage: boolean }>(({ isMainPage }) => ({
  margin: 0,
  paddingTop: isMainPage ? "28px" : "0",
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
  maxWidth: isMainPage ? "none" : "834px",
}));

const CarTitle = styled.h3<{ isMainPage: boolean }>(({ isMainPage }) => ({
  fontWeight: UI_CONSTANTS.FONT_WEIGHTS.BOLD,
  fontSize: isMainPage ? UI_CONSTANTS.FONT_SIZES.LG : UI_CONSTANTS.FONT_SIZES.XL,
  paddingBottom: UI_CONSTANTS.SPACING.SM,
  marginBottom: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
}));

const Price = styled.p<{ isMainPage: boolean }>(({ isMainPage }) => ({
  paddingBlock: isMainPage ? UI_CONSTANTS.SPACING.SM : UI_CONSTANTS.SPACING.MD,
  fontSize: isMainPage ? UI_CONSTANTS.FONT_SIZES.MD : UI_CONSTANTS.FONT_SIZES.LG,
  fontWeight: isMainPage ? UI_CONSTANTS.FONT_WEIGHTS.SEMIBOLD : UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
}));

const ActionsContainer = styled.div<{ isMainPage: boolean }>(({ isMainPage }) => ({
  display: "flex",
  flexDirection: isMainPage ? "row" : "row",
  alignItems: "center",
  gap: isMainPage ? 0 : UI_CONSTANTS.SPACING.SM,
}));

const FavoriteButton = styled.button({
  background: "transparent",
  border: "none",
  paddingInline: UI_CONSTANTS.SPACING.SM,
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
});

const RemoveButton = styled.button({
  background: "transparent",
  border: `2px solid ${UI_CONSTANTS.COLORS.ERROR}`,
  borderRadius: UI_CONSTANTS.BORDER_RADIUS.SM,
  width: "56px",
  height: "56px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
});

export interface CarCardProps {
  car: Car;
  isMainPage?: boolean;
  onBuyClick?: (car: Car) => void;
  onFavoriteToggle?: (carId: number) => void;
  className?: string;
}

const CarCard: FC<CarCardProps> = observer(({
  car,
  isMainPage = true,
  onBuyClick,
  onFavoriteToggle,
  className,
}) => {
  const isFavorite = favoritesStore.isFavorite(car.id);
  const imageSrc = `${APP_CONFIG.GRAPHQL_ENDPOINT}${car.img_src}`;

  const handleBuyClick = () => {
    if (car.availability && onBuyClick) {
      onBuyClick(car);
    }
  };

  const handleFavoriteToggle = () => {
    if (car.availability && onFavoriteToggle) {
      onFavoriteToggle(car.id);
    }
  };

  const handleRemoveFromFavorites = () => {
    if (onFavoriteToggle) {
      onFavoriteToggle(car.id);
    }
  };

  const getFavoriteIconSrc = () => {
    if (!car.availability) return "/fav_denied.svg";
    return isFavorite ? "/fav_set.svg" : "/fav_none.svg";
  };

  const getButtonText = () => {
    return isMainPage ? MESSAGES.BUY_BUTTON : MESSAGES.SELECT_CONFIGURATION;
  };

  return (
    <Card isMainPage={isMainPage} className={className}>
      <ImageWrap isMainPage={isMainPage}>
        {!car.availability && (
          <OutOfStockBadge>{MESSAGES.OUT_OF_STOCK}</OutOfStockBadge>
        )}
        <CarImage
          src={imageSrc}
          alt={`${car.brand} ${car.model}`}
          isMainPage={isMainPage}
          aria-disabled={!car.availability}
        />
      </ImageWrap>

      <CarInfo isMainPage={isMainPage}>
        <CarTitle isMainPage={isMainPage}>
          {car.brand} {car.model}
        </CarTitle>

        {isMainPage ? (
          <CarDetail>
            <span style={{ paddingInlineEnd: '1em' }}>Год: {car.model_year}</span>
            <span>Цвет: {car.color}</span>
          </CarDetail>
        ) : (
          <>
            <CarDetail
              style={{
                marginBottom: UI_CONSTANTS.SPACING.SM,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 3,
                lineClamp: 3,
                boxOrient: "vertical",
                textOverflow: "ellipsis",
              }}
            >
              {car.description}
            </CarDetail>
            <CarDetail style={{ marginBottom: UI_CONSTANTS.SPACING.SM }}>
              Год: {car.model_year}
            </CarDetail>
            <CarDetail>
              Цвет: {car.color}
            </CarDetail>
          </>
        )}

        <Price isMainPage={isMainPage}>от {car.price}</Price>

        <ActionsContainer isMainPage={isMainPage}>
          <CarButton
            onClick={handleBuyClick}
            color={car.availability ? "primary" : "disabled"}
            disabled={!car.availability}
            style={{
              marginInlineEnd: UI_CONSTANTS.SPACING.MD,
              width: isMainPage ? "auto" : "max-content",
              paddingInline: isMainPage ? "99px" : UI_CONSTANTS.SPACING.XL,
              fontSize: UI_CONSTANTS.FONT_SIZES.MD,
              fontWeight: UI_CONSTANTS.FONT_WEIGHTS.MEDIUM,
            }}
          >
            {getButtonText()}
          </CarButton>

          {isMainPage ? (
            <FavoriteButton
              onClick={handleFavoriteToggle}
              disabled={!car.availability}
              aria-label={
                car.availability
                  ? (isFavorite ? ARIA_LABELS.REMOVE_FAVORITE_BUTTON : ARIA_LABELS.FAVORITE_BUTTON)
                  : "Автомобиль недоступен"
              }
            >
              <img src={getFavoriteIconSrc()} alt="" />
            </FavoriteButton>
          ) : (
            <RemoveButton
              onClick={handleRemoveFromFavorites}
              aria-label={ARIA_LABELS.REMOVE_FAVORITE_BUTTON}
            >
              <img src="/delete.svg" alt="Удалить" />
            </RemoveButton>
          )}
        </ActionsContainer>
      </CarInfo>
    </Card>
  );
});

export default CarCard;
