export const APP_CONFIG = {
  GRAPHQL_ENDPOINT: import.meta.env.VITE_GRAPHQL_HTTP || "http://localhost:4000",
  API_BASE_URL: "/api",
  DEBOUNCE_DELAY: 300,
  CARD_WIDTH: "445px",
  CARD_PADDING_BOTTOM: "64px",
  SEARCH_BOX_WIDTH: "445px",
} as const;

export const UI_CONSTANTS = {
  COLORS: {
    PRIMARY: "#4F2CD9",
    PRIMARY_HOVER: "#3213AC",
    PRIMARY_ACTIVE: "#240C86",
    DISABLED: "#D9D9D9",
    DISABLED_HOVER: "#bebebe",
    ERROR: "#D73737",
    TEXT_PRIMARY: "#000000",
    TEXT_SECONDARY: "#595959",
    BORDER: "#D9D9D9",
    WHITE: "#ffffff",
    BLACK: "#000000",
  },
  SPACING: {
    XS: "4px",
    SM: "8px",
    MD: "16px",
    LG: "24px",
    XL: "32px",
    XXL: "64px",
  },
  BORDER_RADIUS: {
    SM: "5px",
    MD: "15px",
  },
  FONT_SIZES: {
    SM: "14px",
    MD: "16px",
    LG: "24px",
    XL: "36px",
    XXL: "48px",
  },
  FONT_WEIGHTS: {
    LIGHT: "300",
    NORMAL: "400",
    MEDIUM: "500",
    SEMIBOLD: "600",
    BOLD: "700"
  },
} as const;

export const SORT_OPTIONS = [
  {
    label: "Сначала в наличии",
    icon: "/icons/available.svg",
    value: "available",
  },
  { label: "По имени (A-Z)", icon: "/icons/a-z.svg", value: "az" },
  { label: "По имени (Z-A)", icon: "/icons/z-a.svg", value: "za" },
  { label: "Сначала новее", icon: "/icons/new.svg", value: "new" },
  { label: "Сначала старше", icon: "/icons/old.svg", value: "old" },
  { label: "Сначала дешевле", icon: "/icons/cheap.svg", value: "cheap" },
  {
    label: "Сначала дороже",
    icon: "/icons/expensive.svg",
    value: "expensive",
  },
] as const;

export const PLURAL_RULES_FAV = {
  zero: "позиций",
  one: "позиция",
  two: "позиции",
  few: "позиции",
  many: "позиций",
  other: "позиций",
} as const;

export const ROUTES = {
  HOME: "/",
  FAVORITES: "/favorites",
} as const;

export const MESSAGES = {
  LOADING: "Загрузка...",
  ERROR_PREFIX: "Ошибка:",
  NO_FAVORITES: "Здесь пока ничего нет",
  OUT_OF_STOCK: "Нет в наличии",
  SEARCH_PLACEHOLDER: "Найти авто",
  BUY_BUTTON: "Купить",
  SELECT_CONFIGURATION: "Выбрать комплектацию",
  FAVORITES_TITLE: "Избранные товары",
} as const;

export const ARIA_LABELS = {
  SEARCH_INPUT: "Найти авто",
  SORT_SELECT: "Сортировка автомобилей",
  FAVORITE_BUTTON: "Добавить в избранное",
  REMOVE_FAVORITE_BUTTON: "Удалить из избранного",
  BUY_BUTTON: "Купить автомобиль",
  CAR_IMAGE: "Фото автомобиля",
} as const;
