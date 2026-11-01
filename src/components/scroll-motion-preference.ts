type MotionPreference = Pick<
  MediaQueryList,
  "matches" | "addEventListener" | "removeEventListener"
>;

export function runWhileMotionAllowed(
  preference: MotionPreference,
  activate: () => () => void,
): () => void {
  let deactivate: (() => void) | undefined;

  const sync = () => {
    if (preference.matches) {
      deactivate?.();
      deactivate = undefined;
    } else if (!deactivate) {
      deactivate = activate();
    }
  };

  preference.addEventListener("change", sync);
  sync();

  return () => {
    preference.removeEventListener("change", sync);
    deactivate?.();
    deactivate = undefined;
  };
}
