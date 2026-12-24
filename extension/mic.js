// Thanh bên không hiện được hộp thoại xin quyền micro nên phải xin trong một tab riêng.
const status = document.getElementById('status');
navigator.mediaDevices.getUserMedia({ audio: true }).then(
  (stream) => {
    stream.getTracks().forEach((track) => track.stop());
    status.textContent = 'Đã cấp quyền micro. Bạn có thể đóng tab này và bấm “Bắt đầu dịch trực tiếp” lại trong thanh bên.';
  },
  (err) => {
    status.textContent = `Chưa dùng được micro (${err.name}). Hãy cho phép micro trong cài đặt trang của tiện ích rồi tải lại tab này.`;
  }
);
