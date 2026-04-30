import { FC, useEffect, useMemo, useState, useCallback } from "react";
import { Query } from "../../graphql/generated";
import styled from "@emotion/styled";
import FilterSelect from "../../components/FilterSelect";
import SearchBox from "../../components/SearchBox";
import CarCard from "../../components/CarCard";
import Loading from "../../components/Loading";
import CenterFlex from "../../components/CenterFlex";
import { useQuery } from "@apollo/client/react";
import { GET_ALL } from "../../graphql/queries";
import favoritesStore from "../../stores/favoritesStore";
import { observer } from "mobx-react-lite";
import { Car } from "../../graphql/generated";
import { APP_CONFIG, UI_CONSTANTS, MESSAGES } from "../../constants";

const CarsContainer = styled.div({
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "16px",
});

const ControlsContainer = styled.div({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingBlock: UI_CONSTANTS.SPACING.XL,
  flexWrap: "wrap",
  gap: UI_CONSTANTS.SPACING.MD,
});

const SearchContainer = styled.div({
  display: "flex",
  alignItems: "center",
  gap: UI_CONSTANTS.SPACING.MD,
});

const ErrorMessage = styled.div({
  textAlign: "center",
  padding: UI_CONSTANTS.SPACING.XL,
  fontSize: UI_CONSTANTS.FONT_SIZES.MD,
  color: UI_CONSTANTS.COLORS.ERROR,
});

export interface CarsProps {
  useServerSearch?: boolean;
}

export type SortOption = "available" | "az" | "za" | "new" | "old" | "cheap" | "expensive";

const Cars: FC<CarsProps> = observer(({ useServerSearch = false }) => {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [sort, setSort] = useState<SortOption>("available");

  const { data, loading, error, refetch } = useQuery<Query>(GET_ALL, {
    variables: { search: null },
    fetchPolicy: "cache-and-network",
  });

  const cars: Query["cars"] = data?.cars ?? [];

  // дебаунс
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, APP_CONFIG.DEBOUNCE_DELAY);

    return () => clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    if (!useServerSearch) return;
    
    const searchQuery = debouncedSearch === "" ? null : debouncedSearch;
    if (typeof refetch === "function") {
      refetch({ search: searchQuery }).catch(() => {});
    }
  }, [debouncedSearch, refetch, useServerSearch]);

  const filteredCars = useMemo(() => {
    if (useServerSearch) return cars;
    if (!debouncedSearch) return cars;

    const query = debouncedSearch.toLowerCase();
    return cars.filter((car) => {
      const searchableFields = [
        car.brand,
        car.model,
        String(car.model_year),
        car.color,
        car.price,
        car.description,
        `${car.brand} ${car.model}`,
      ];

      return searchableFields.some(field => 
        field?.toLowerCase().includes(query)
      );
    });
  }, [cars, debouncedSearch, useServerSearch]);

  const sortedCars = useMemo(() => {
    const carsToSort = useServerSearch ? cars : filteredCars;
    const carsArray = [...carsToSort];

    const parsePrice = (price: string | null | undefined): number => {
      if (!price) return 0;
      const numericPrice = parseFloat(price.replace(/[^\d.-]/g, ""));
      return isNaN(numericPrice) ? 0 : numericPrice;
    };

    switch (sort) {
      case "available":
        carsArray.sort((a, b) => {
          if (a.availability === b.availability) return 0;
          return a.availability ? -1 : 1;
        });
        break;
      case "az":
        carsArray.sort((a, b) =>
          `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`, undefined, {
            sensitivity: "base",
          })
        );
        break;
      case "za":
        carsArray.sort((a, b) =>
          `${b.brand} ${b.model}`.localeCompare(`${a.brand} ${a.model}`, undefined, {
            sensitivity: "base",
          })
        );
        break;
      case "new":
        carsArray.sort((a, b) => (b.model_year ?? 0) - (a.model_year ?? 0));
        break;
      case "old":
        carsArray.sort((a, b) => (a.model_year ?? 0) - (b.model_year ?? 0));
        break;
      case "cheap":
        carsArray.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case "expensive":
        carsArray.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      default:
        break;
    }

    return carsArray;
  }, [cars, filteredCars, sort, useServerSearch]);

  const handleBuyClick = useCallback((car: Car) => {
    alert("stub!");
  }, []);

  const handleFavoriteToggle = useCallback((carId: number) => {
    favoritesStore.toggle(carId);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSort(value as SortOption);
  }, []);

  return (
    <>
      <ControlsContainer>
        <CenterFlex>
          <FilterSelect value={sort} onChange={handleSortChange} />
        </CenterFlex>

        <SearchContainer>
          <SearchBox
            value={search}
            onChange={handleSearchChange}
            placeholder={MESSAGES.SEARCH_PLACEHOLDER}
          />
        </SearchContainer>
      </ControlsContainer>

      {loading && <Loading message={MESSAGES.LOADING} />}
      {error && <ErrorMessage>{MESSAGES.ERROR_PREFIX} {error.message}</ErrorMessage>}

      <CarsContainer>
        {sortedCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            isMainPage={true}
            onBuyClick={handleBuyClick}
            onFavoriteToggle={handleFavoriteToggle}
          />
        ))}
      </CarsContainer>
    </>
  );
});

export default Cars;