/** App đang chạy trong tiện ích Chrome/Edge (thư mục `extension/`). */
export const IS_EXTENSION = window.location.protocol === 'chrome-extension:';

declare const chrome: {
  runtime: { getURL(path: string): string };
  tabs: {
    query(info: { active: boolean; currentWindow: boolean }): Promise<{ id?: number }[]>;
    create(props: { url: string }): Promise<unknown>;
  };
  tabCapture: { getMediaStreamId(options: { targetTabId: number }): Promise<string> };
};

/**
 * Thu âm tab đang mở mà không cần hộp thoại chia sẻ.
 * Trả về null nếu tab chưa được cấp quyền (người dùng chưa bấm biểu tượng tiện ích trên tab đó).
 */
export async function captureActiveTab(): Promise<MediaStream | null> {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id === undefined) return null;
    const streamId = await chrome.tabCapture.getMediaStreamId({ targetTabId: tab.id });
    return await navigator.mediaDevices.getUserMedia({
      audio: { mandatory: { chromeMediaSource: 'tab', chromeMediaSourceId: streamId } },
    } as unknown as MediaStreamConstraints);
  } catch (err) {
    console.warn('tabCapture không dùng được, chuyển sang hộp thoại chia sẻ:', err);
    return null;
  }
}

/** Thanh bên không hiện được hộp thoại xin quyền micro: mở tab xin quyền nếu chưa có. */
export async function ensureMicPermission(): Promise<void> {
  const { state } = await navigator.permissions.query({ name: 'microphone' });
  if (state === 'granted') return;
  await chrome.tabs.create({ url: chrome.runtime.getURL('mic.html') });
  throw new Error('Hãy cho phép micro trong tab vừa mở, rồi bấm bắt đầu lại.');
}
