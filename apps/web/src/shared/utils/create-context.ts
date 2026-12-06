import type { Context, Provider } from 'react';
import { use as ReactUse, createContext as createReactContext } from 'react';

interface CreateContextOptions<T> {
  hookName?: string | undefined;
  providerName?: string | undefined;
  errorMessage?: string | undefined;
  name?: string | undefined;
  defaultValue?: T | undefined;
}

type CreateContextReturn<T> = [Provider<T>, () => T, Context<T>];

function getErrorMessage(hook: string, provider: string) {
  return `${hook} returned \`undefined\`. Seems you forgot to wrap component within ${provider}`;
}

export function createContext<T>(options: CreateContextOptions<T> = {}) {
  const {
    name,
    hookName = 'useContext',
    providerName = 'Provider',
    errorMessage,
    defaultValue,
  } = options;

  const Context = createReactContext<T | undefined>(defaultValue);

  Context.displayName = name;

  // biome-ignore lint/correctness/noComponentHookFactories: createContext runs once per context at module level, so the hook keeps one identity
  function useContext() {
    const context = ReactUse(Context);

    if (!context) {
      const error = new Error(errorMessage ?? getErrorMessage(hookName, providerName));
      error.name = 'ContextError';
      Error.captureStackTrace?.(error, useContext);
      throw error;
    }

    return context;
  }

  return [Context.Provider, useContext, Context] as CreateContextReturn<T>;
}
