import { createPoll } from "ags/time"
export default function Gpu() {
  const gpu = createPoll(
    "",
    1000,
    "nvidia-smi --query-gpu=utilization.gpu --format=csv,noheader,nounits ",
    stdout => `${stdout.trim()}%`);

  return (
    <label label={gpu} class="gpu" />
  )
}


