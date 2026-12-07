let handler: (() => void) | null = null;

export const authEvents = {
  setSignOutHandler(fn: (() => void) | null) {
    handler = fn;
  },
  signout() {
    handler?.();
  },
};
