// Grok Imagine Video 1.5 Lite 示例，单位为美元分。
// 费率快照：https://docs.x.ai/developers/pricing （2026-11-29）
// 两个虚构批次，无网络访问和 API 请求。
const batches = [
  {label: '720p 文字生视频', videos: 2, outputSecondsPerVideo: 6, outputCentsPerSecond: 3, inputImagesPerVideo: 0},
  {label: '1080p 首帧图生视频', videos: 3, outputSecondsPerVideo: 5, outputCentsPerSecond: 14, inputImagesPerVideo: 1},
];
const inputImageCents = 1;
const usd = cents => (cents / 100).toFixed(2);

let totalCents = 0;
for (const batch of batches) {
  const outputCents = batch.videos * batch.outputSecondsPerVideo * batch.outputCentsPerSecond;
  const mediaCents = batch.videos * batch.inputImagesPerVideo * inputImageCents;
  const subtotalCents = outputCents + mediaCents;
  console.log(`${batch.label}　输出 ${usd(outputCents)} + 输入图 ${usd(mediaCents)} = ${usd(subtotalCents)} 美元`);
  totalCents += subtotalCents;
}
console.log(`合计 ${usd(totalCents)} 美元`);
