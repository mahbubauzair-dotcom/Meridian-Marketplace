import { CurrencyCode, PriceType, SiteSettings } from '../types';

export function formatPrice(
  amount: number,
  currency: CurrencyCode = 'PKR',
  priceType: PriceType = 'fixed',
  targetCurrency?: CurrencyCode,
  currencyRates?: Record<CurrencyCode, number>
): string {
  if (priceType === 'contact_for_price') {
    return 'Price on Request';
  }

  let finalAmount = amount;
  let finalCurrency = currency;

  if (targetCurrency && currencyRates && targetCurrency !== currency) {
    // Convert: amount in PKR -> USD -> targetCurrency
    const inUSD = amount / (currencyRates[currency] || 1);
    finalAmount = inUSD * (currencyRates[targetCurrency] || 1);
    finalCurrency = targetCurrency;
  }

  const rounded = Math.round(finalAmount);

  // Formatting for South Asian Lakhs/Crores helper or International standard
  if (finalCurrency === 'PKR') {
    const formattedNum = new Intl.NumberFormat('en-PK').format(rounded);
    const suffix = priceType === 'negotiable' ? ' (Negotiable)' : '';
    return `PKR ${formattedNum}${suffix}`;
  } else if (finalCurrency === 'AED') {
    const formattedNum = new Intl.NumberFormat('en-AE').format(rounded);
    const suffix = priceType === 'negotiable' ? ' (Negotiable)' : '';
    return `AED ${formattedNum}${suffix}`;
  } else if (finalCurrency === 'USD') {
    const formattedNum = new Intl.NumberFormat('en-US').format(rounded);
    const suffix = priceType === 'negotiable' ? ' (Negotiable)' : '';
    return `$${formattedNum}${suffix}`;
  } else if (finalCurrency === 'EUR') {
    const formattedNum = new Intl.NumberFormat('de-DE').format(rounded);
    const suffix = priceType === 'negotiable' ? ' (Negotiable)' : '';
    return `€${formattedNum}${suffix}`;
  }

  return `${finalCurrency} ${new Intl.NumberFormat().format(rounded)}`;
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  return date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function generateWhatsAppLink(
  whatsappNumber: string,
  listingTitle: string,
  listingSku: string,
  priceText: string,
  listingUrl?: string
): string {
  // Clean phone number (strip spaces, dashes, plus)
  const cleanPhone = whatsappNumber.replace(/[^\d]/g, '');
  
  const message = `Hello Meridian Direct,

I am interested in this listing from your official marketplace:

*${listingTitle}*
Listing SKU: #${listingSku}
Price: ${priceText}

Is this item currently available? Could you please share more details or inspection availability?

Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateCallLink(phoneNumber: string): string {
  const cleanPhone = phoneNumber.replace(/[^\d+]/g, '');
  return `tel:${cleanPhone}`;
}

export function generateShareUrl(listingSlug: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/listing/${listingSlug}`;
  }
  return `https://meridian-classifieds.app/listing/${listingSlug}`;
}
