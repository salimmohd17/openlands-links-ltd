import { defaultProperties } from "./defaultConfig";

export const properties = defaultProperties;

export const getProperty = (slug) =>
  properties.find((property) => property.slug === slug || property.id === slug);
