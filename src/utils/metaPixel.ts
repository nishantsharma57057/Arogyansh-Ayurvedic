declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

export const META_PIXEL_ID = '2276582279739521';

function safeFbq(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    if (params) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  }
}

export function trackPageView() {
  safeFbq('PageView');
}

export function trackViewContent(product: {
  id: string;
  name: string;
  price: number;
}) {
  safeFbq('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price,
    currency: 'INR',
  });
}

export function trackAddToCart(item: {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}) {
  safeFbq('AddToCart', {
    content_ids: [item.id],
    content_name: item.name,
    content_type: 'product',
    value: item.price * (item.quantity ?? 1),
    currency: 'INR',
  });
}

export function trackInitiateCheckout(payload: {
  contentIds: string[];
  numItems: number;
  value: number;
}) {
  safeFbq('InitiateCheckout', {
    content_ids: payload.contentIds,
    content_type: 'product',
    num_items: payload.numItems,
    value: payload.value,
    currency: 'INR',
  });
}

export function trackLead(payload: {
  contentName?: string;
  contentIds?: string[];
  value?: number;
}) {
  safeFbq('Lead', {
    content_name: payload.contentName ?? 'WhatsApp Order',
    content_ids: payload.contentIds ?? [],
    value: payload.value ?? 0,
    currency: 'INR',
  });
}

export function trackContact(source: string) {
  safeFbq('Contact', {
    content_name: source,
  });
}
