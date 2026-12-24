/** App đang chạy trong khung nhúng do public/embed.js tạo ra (`?embed=1`). */
export const IS_EMBED = new URLSearchParams(window.location.search).has('embed');
