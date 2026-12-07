// Shared by the client hook and the server layout, so this module must stay free of "use client".

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "bansoschain-theme";

export const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

/**
 * Runs in <head> before the first paint: a stored choice wins, otherwise the system preference.
 * Without it a dark-mode visitor would see the light page flash on every load.
 */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
