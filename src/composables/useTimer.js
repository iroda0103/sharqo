import { ref, computed, onUnmounted } from 'vue';

/**
 * Countdown timer composable
 * @param {number} initialSeconds - Duration in seconds
 * @param {Function} onComplete - Callback when timer reaches 0
 */
export const useTimer = (initialSeconds = 30, onComplete = () => {}) => {
  const seconds = ref(initialSeconds);
  const isRunning = ref(false);
  let intervalId = null;

  const progress = computed(() => ((initialSeconds - seconds.value) / initialSeconds) * 100);
  const isWarning = computed(() => seconds.value <= 10 && seconds.value > 0);
  const isDanger = computed(() => seconds.value <= 5 && seconds.value > 0);

  const formattedTime = computed(() => {
    const m = Math.floor(seconds.value / 60);
    const s = seconds.value % 60;
    return m > 0 ? `${m}:${s.toString().padStart(2, '0')}` : `${s}s`;
  });

  const start = () => {
    if (isRunning.value) return;
    isRunning.value = true;
    intervalId = setInterval(() => {
      if (seconds.value <= 0) {
        stop();
        onComplete();
        return;
      }
      seconds.value--;
    }, 1000);
  };

  const stop = () => {
    if (intervalId) clearInterval(intervalId);
    isRunning.value = false;
  };

  const reset = (newDuration) => {
    stop();
    seconds.value = newDuration ?? initialSeconds;
  };

  onUnmounted(() => stop());

  return { seconds, isRunning, progress, formattedTime, isWarning, isDanger, start, stop, reset };
};
