class PcmCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.bufferSize = 2048;
    this.buffer = new Float32Array(this.bufferSize);
    this.bufferIndex = 0;

    // DC-Blocker state: khử độ lệch một chiều của micro
    this.lastInput = 0;
    this.lastOutput = 0;

    // Adaptive Soft Noise Gate
    this.gateThreshold = 0.007; // Default medium threshold
    this.currentGain = 1.0;
    this.gainAttack = 0.12;   // Mở cổng mượt (~5ms)
    this.gainRelease = 0.02;  // Đóng cổng êm (~150ms) để giữ trọn vẹn âm đuôi từ vựng

    this.port.onmessage = (e) => {
      if (e.data && typeof e.data.gateThreshold === 'number') {
        this.gateThreshold = e.data.gateThreshold;
      }
    };
  }

  process(inputs) {
    const input = inputs[0];
    if (!input || !input[0]) return true;
    const channelData = input[0];

    // 1. Tính toán năng lượng RMS của block âm thanh hiện tại
    let sumSquares = 0;
    for (let i = 0; i < channelData.length; i++) {
      sumSquares += channelData[i] * channelData[i];
    }
    const rms = Math.sqrt(sumSquares / channelData.length);

    // 2. Xác định mục tiêu Gain dựa trên ngưỡng tiếng ồn
    let targetGain = 1.0;
    if (this.gateThreshold > 0 && rms < this.gateThreshold) {
      // Khi không có tiếng nói (chỉ có tiếng quạt nền / xì phòng):
      // Giảm âm lượng xuống ~24dB (0.06x) để triệt tiêu tiếng rè, tránh ngắt đột ngột gây click âm
      targetGain = 0.06;
    }

    // 3. Xử lý mẫu âm thanh qua Gate và DC-Blocker
    for (let i = 0; i < channelData.length; i++) {
      // Smooth envelope follower
      if (this.currentGain < targetGain) {
        this.currentGain += (targetGain - this.currentGain) * this.gainAttack;
      } else {
        this.currentGain += (targetGain - this.currentGain) * this.gainRelease;
      }

      const gatedSample = channelData[i] * this.currentGain;

      // DC Blocker filter: y[n] = x[n] - x[n-1] + 0.995 * y[n-1]
      const filteredSample = gatedSample - this.lastInput + 0.995 * this.lastOutput;
      this.lastInput = gatedSample;
      this.lastOutput = filteredSample;

      this.buffer[this.bufferIndex++] = filteredSample;
      if (this.bufferIndex >= this.bufferSize) {
        this.port.postMessage(this.buffer.slice(0));
        this.bufferIndex = 0;
      }
    }

    return true;
  }
}

registerProcessor('pcm-capture-processor', PcmCaptureProcessor);
