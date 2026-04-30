import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useApolloClient } from "@apollo/client/react";
import { observer } from "mobx-react-lite";
import { FC } from "react";
import { Query, Car } from "../../graphql/generated";
import { GET_BY_ID } from "../../graphql/queries";
import favoritesStore from "../../stores/favoritesStore";
import CarCard from "../../components/CarCard";
import Loading from "../../components/Loading";
import styled from "@emotion/styled";
import { APP_CONFIG, UI_CONSTANTS, MESSAGES, PLURAL_RULES_FAV } from "../../constants";

const FavoritesContainer = styled.div({
  marginBottom: UI_CONSTANTS.SPACING.XXL,
});

const FavoritesTitle = styled.h1({
  paddingBlock: UI_CONSTANTS.SPACING.LG,
  fontSize: UI_CONSTANTS.FONT_SIZES.XXL,
  borderBottom: `1px solid ${UI_CONSTANTS.COLORS.BORDER}`,
  margin: 0,
});

const FavoritesList = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginBlock: "56px",
});

const CarItem = styled.div({
  display: "flex",
  flexDirection: "column",
});

const Divider = styled.hr({
  borderTop: "none",
  borderBottom: `1px solid ${UI_CONSTANTS.COLORS.BORDER}`,
  marginBottom: UI_CONSTANTS.SPACING.MD,
});

const ErrorMessage = styled.div({
  textAlign: "center",
  padding: UI_CONSTANTS.SPACING.XL,
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  color: UI_CONSTANTS.COLORS.ERROR,
});

const EmptyMessage = styled.div({
  textAlign: "center",
  padding: UI_CONSTANTS.SPACING.XL,
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  color: UI_CONSTANTS.COLORS.TEXT_SECONDARY,
});

const Favorites: FC = observer(() => {
  const client = useApolloClient();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const pluralRules = useMemo(() => new Intl.PluralRules("ru"), []);

  const getPluralForm = useCallback((count: number): string => {
    const rule = pluralRules.select(count).toString();
    return PLURAL_RULES_FAV[rule as keyof typeof PLURAL_RULES_FAV] || PLURAL_RULES_FAV.other;
  }, [pluralRules]);

  const fetchFavoriteCars = useCallback(async () => {
    const favoriteIds = Array.from(favoritesStore.favorites.keys()).map(Number);
    
    if (!favoriteIds.length) {
      setCars([]);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    try {
      const results = await Promise.all(
        favoriteIds.map((id) =>
          client
            .query<Query>({ query: GET_BY_ID, variables: { id } })
            .then((res) => res.data?.car)
        )
      );

      if (!cancelled) {
        const validCars = results.filter(Boolean) as Car[];
        setCars(validCars);
      }
    } catch (err) {
      if (!cancelled) {
        setError(err as Error);
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [client]);

  useEffect(() => {
    const cleanup = async () => {
      await fetchFavoriteCars();
    };
    return () => {cleanup()};
  }, [fetchFavoriteCars]);

  const handleBuyClick = useCallback((car: Car) => {
    alert("stub!");
  }, []);

  const handleFavoriteToggle = useCallback((carId: number) => {
    favoritesStore.toggle(carId);
    fetchFavoriteCars();
  }, []);

  const titleText = cars.length > 0 
    ? `${MESSAGES.FAVORITES_TITLE} — ${cars.length} ${getPluralForm(cars.length)}`
    : MESSAGES.FAVORITES_TITLE;

  return (
    <FavoritesContainer>
      <FavoritesTitle>{titleText}</FavoritesTitle>
      
      {loading && <Loading message={MESSAGES.LOADING} />}
      {error && <ErrorMessage>{MESSAGES.ERROR_PREFIX} {error.message}</ErrorMessage>}

      <FavoritesList>
        {cars.length === 0 && !loading && !error ? (
          <EmptyMessage>{MESSAGES.NO_FAVORITES}</EmptyMessage>
        ) : (
          cars.map((car, index) => (
            <CarItem key={car.id}>
              <CarCard
                car={car}
                isMainPage={false}
                onBuyClick={handleBuyClick}
                onFavoriteToggle={handleFavoriteToggle}
              />
              {index !== cars.length - 1 && <Divider />}
            </CarItem>
          ))
        )}
      </FavoritesList>
    </FavoritesContainer>
  );
});

export default Favorites;