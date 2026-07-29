import { createPoll } from "ags/time"
export default function Clock() {
  const clock = createPoll("", 1000, "date +%R");
  return (
    <label class="clock" label={clock} />
  )
}
