/**
 * Lớp bảo vệ phía trình duyệt:
 * - Chặn F12, Ctrl+Shift+I/J/C, Ctrl+U, Ctrl+S, Cmd+Option+I/J/C/U
 * - Chặn chuột phải (trừ vùng nhập liệu / chỉnh sửa kế hoạch tuần)
 * - Cảnh báo khi phát hiện cửa sổ DevTools mở (chỉ bật ở bản production)
 */
export function installClientProtection(onDevToolsDetected) {
  const onKeyDown = (e) => {
    const key = (e.key || '').toUpperCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;

    if (
      key === 'F12' ||
      (ctrlOrMeta && e.shiftKey && ['I', 'J', 'C'].includes(key)) ||
      (ctrlOrMeta && e.altKey && ['I', 'J', 'C'].includes(key)) ||
      (ctrlOrMeta && ['U', 'S'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    return undefined;
  };

  const onContextMenu = (e) => {
    const target = e.target;
    const isEditable =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable);
    if (!isEditable) {
      e.preventDefault();
    }
  };

  document.addEventListener('keydown', onKeyDown, true);
  document.addEventListener('contextmenu', onContextMenu, true);

  let intervalId = null;
  const isMobileOrTouch =
    typeof window !== 'undefined' &&
    (window.innerWidth < 1024 ||
      window.matchMedia?.('(pointer: coarse)')?.matches ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));

  if (import.meta.env.PROD && !isMobileOrTouch && typeof onDevToolsDetected === 'function') {
    intervalId = window.setInterval(() => {
      // Bỏ qua nếu đang mở bàn phím ảo hoặc focus vào ô nhập liệu trên thiết bị cảm ứng
      if (window.innerWidth < 1024) {
        onDevToolsDetected(false);
        return;
      }
      const widthGap = window.outerWidth - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      if (widthGap > 240 || heightGap > 240) {
        onDevToolsDetected(true);
      } else {
        onDevToolsDetected(false);
      }
    }, 1500);
  }

  return () => {
    document.removeEventListener('keydown', onKeyDown, true);
    document.removeEventListener('contextmenu', onContextMenu, true);
    if (intervalId) window.clearInterval(intervalId);
  };
}
