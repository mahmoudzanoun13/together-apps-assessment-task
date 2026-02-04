import '@testing-library/jest-dom';
import { vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

// We'll expose the state setter through a global helper or just check the call on the mock
vi.mock('nuqs', () => {
  const mockSetter = vi.fn();
  return {
    useQueryState: vi.fn((key: string, parser: { defaultValue?: string }) => {
      const value = parser.defaultValue || '';
      return [value, mockSetter];
    }),
    parseAsString: {
      withDefault: (val: string) => ({
        defaultValue: val,
        withOptions: () => ({ defaultValue: val }),
      }),
    },
  };
});
