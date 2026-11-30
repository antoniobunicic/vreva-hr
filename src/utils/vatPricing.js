// Consumer view of the price list: every amount with PDV added. Works on the
// locale strings themselves ("1.200 €" / "€1,200", also inside sentences like
// "Naplata godišnje (8 € mjesečno)"), so the page renders the converted copy
// the same way it renders the original.

const HR_MONEY = /(\d{1,3}(?:\.\d{3})*(?:,\d{2})?) €/g;
const EN_MONEY = /€(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/g;

const format = (amount, locale) => {
  const whole = Number.isInteger(amount);
  return amount.toLocaleString(locale === 'en' ? 'en-GB' : 'hr-HR', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
    useGrouping: 'always',
  });
};

function addVat(text, vat, locale) {
  if (!text) return text;
  const factor = 1 + vat.rate / 100;
  // Round to whole cents so 38 € → 47,50 €
  const gross = (n) => Math.round(n * factor * 100) / 100;
  if (locale === 'en') {
    return text.replace(EN_MONEY, (_, n) => `€${format(gross(parseFloat(n.replace(/,/g, ''))), 'en')}`);
  }
  return text.replace(HR_MONEY, (_, n) => `${format(gross(parseFloat(n.replace(/\./g, '').replace(',', '.'))), 'hr')} €`);
}

export function withVat(pricing, locale) {
  const { vat } = pricing;
  const convert = (item) => ({
    ...item,
    price: addVat(item.price, vat, locale),
    anchor: addVat(item.anchor, vat, locale),
    monthly: addVat(item.monthly, vat, locale),
    // the toggle already says these are consumer prices, so no "+ PDV" note
    note: '',
  });
  return {
    ...pricing,
    packages: pricing.packages.map(convert),
    webshop: pricing.webshop && convert(pricing.webshop),
    extras: pricing.extras && { ...pricing.extras, items: pricing.extras.items.map(convert) },
  };
}
