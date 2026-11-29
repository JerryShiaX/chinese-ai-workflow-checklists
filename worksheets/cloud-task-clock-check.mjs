import { setTimeout as wait } from 'node:timers/promises';

// Run the same file in both environments: node cloud-task-clock-check.mjs
// Each line records when the process actually ran, in UTC.
const sampleCount = 6;
const intervalMilliseconds = 10_000;

for (let sequence = 1; sequence <= sampleCount; sequence++) {
  console.log(`${sequence}\t${new Date().toISOString()}`);
  if (sequence < sampleCount) await wait(intervalMilliseconds);
}
