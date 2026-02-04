# Enterprise Dashboard with Real-Time Metrics

A high-performance mini-dashboard built with Next.js 16+, featuring real-time system monitoring, activity logs, and optimistic UI updates.

## 🚀 Key Features

- **Server-Side Data Fetching**: Utilizes Next.js App Router and Server Components for efficient, cached data retrieval with **60-second revalidation**.
- **Interactive Filtering (Debounced)**: Advanced search and category filtering synced with URL parameters using `nuqs`. Search is **debounced (300ms)** to optimize performance.
- **Optimistic UI Updates**: Instant feedback when dismissing activities using React's `useOptimistic` hook. The item stays dismissed even after revalidation thanks to persistent in-memory mock state.
- **System Health Monitoring**: Real-time metrics visualization (CPU, Memory, Uptime, RPS) with a pulsing live indicator.
- **Robust Error Handling**: Dedicated `loading.tsx` and `error.tsx` boundaries for a smooth user experience.
- **Comprehensive Testing**: Full coverage including unit tests (logic), integration tests (component interaction), and E2E tests (user flows).

## 🛠 Tech Stack

- **Framework**: [Next.js 16+](https://nextjs.org/) (App Router & Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4+](https://tailwindcss.com/)
- **State Management**: [nuqs](https://nuqs.47ng.com/) (Type-safe URL state)
- **Testing**:
  - Unit/Integration: [Vitest](https://vitest.dev/)
  - E2E: [Playwright](https://playwright.dev/)

## 🏗 Implementation Highlights

- **Cache Verification**: The API routes include timestamped logs to prove revalidation cycles. Run `pnpm start` and watch the terminal to see cache hits vs. background revalidations.
- **Data Persistence**: Uses a `globalThis` pattern in development to maintain the "Dismissed" state across module hot-reloads, ensuring a realistic testing environment.
- **Accessible UI**: Interactive items use appropriate semantic elements and `cursor-pointer` for clear UX.

## 🏁 Getting Started

### Prerequisites

Ensure you have [pnpm](https://pnpm.io/) installed:

```bash
npm install -g pnpm
```

### Installation

```bash
pnpm install
```

### Development

Run the development server:

```bash
pnpm run dev
```

### Build & Production (Recommended for Cache Testing)

```bash
pnpm run build
pnpm run start
```

## 🧪 Testing

### Unit & Integration Tests (Vitest)

```bash
pnpm run test
```

### End-to-End Tests (Playwright)

```bash
pnpm run test:e2e
```

## 📁 Project Structure

- `src/app`: Nextjs pages, API routes, and global flow handling.
- `src/components`: Reusable UI components.
- `src/lib`: Logic, utility functions, and mock data engine.
- `src/actions`: Server Actions for mutations (Dismiss/Revalidate).
- `src/tests`: Unit, Integration, and E2E test suites.

---

Created as a Frontend assessment task for **Together Apps**.
