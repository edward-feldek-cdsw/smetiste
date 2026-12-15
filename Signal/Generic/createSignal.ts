type Listener = () => void;

export const createSignal = <T>(initialValue: T) => {
  let value = initialValue;
  const listeners = new Set<Listener>();

  return {
    getSnapshot: () => value,

    set: (newValue: T) => {
      if (Object.is(value, newValue)) return;

      value = newValue;
      listeners.forEach((listener) => listener());
    },

    subscribe: (listener: Listener) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};