const LOCALE = "es-ES";

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
});

export const formatCurrency = (value: number): string =>
  currencyFormatter.format(value);

export const formatDate = (date: Date): string =>
  date.toLocaleDateString(LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
