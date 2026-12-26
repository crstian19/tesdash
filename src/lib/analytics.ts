interface Umami {
	track(event: string, data?: Record<string, string | boolean>): void;
}

/**
 * Counts a usage event. Does nothing unless the site was built with Umami.
 * Never pass anything the user typed: custom app names, URLs or categories.
 */
export function track(event: string, data?: Record<string, string | boolean>) {
	(window as Window & { umami?: Umami }).umami?.track(event, data);
}
