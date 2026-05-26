# Pre-Deployment Checklist

Run through this before every deploy. Each section is a gate — don't ship if items are unresolved.

---

## Accessibility

- [ ] All interactive elements (buttons, links, inputs) are reachable and operable by keyboard alone
- [ ] Focus order follows a logical reading sequence — no focus traps, no skipped elements
- [ ] `:focus-visible` styles are present and visible on every interactive element
- [ ] Tooltips, dropdowns, and modals open/close on both mouse and keyboard (Enter, Space, Escape)
- [ ] All images have meaningful `alt` text, or `alt=""` + `aria-hidden="true"` if decorative
- [ ] `aria-label` values are human-readable — describe the action or destination, not a machine ID
- [ ] Dynamic content changes (loading, errors, live updates) are announced via `role="status"`, `role="alert"`, or `aria-live`
- [ ] Color contrast meets WCAG AA (4.5:1 for body text, 3:1 for large text and UI components)
- [ ] No information is conveyed by color alone

---

## Hover & Interaction States

- [ ] Every interactive element has a distinct hover state
- [ ] Hover and focus states are consistent — if hover does something, focus should too
- [ ] Active/pressed states are present on buttons
- [ ] Transitions are smooth and not jarring (aim for 150–300ms)
- [ ] Touch targets are at least 44×44px on mobile

---

## Loading & Error States

- [ ] Initial load has a skeleton or placeholder that matches the content layout (no layout shift)
- [ ] Subsequent loads (e.g. filter changes) don't blank the page — fade or keep previous content visible
- [ ] Error states are visible, readable, and suggest a next action where possible
- [ ] Empty states are handled — no blank sections or broken grids
- [ ] Network failures don't throw uncaught errors to the console

---

## Responsive Behavior

- [ ] Layout is tested at 320px, 480px, 768px, and 1280px+
- [ ] No horizontal overflow at any breakpoint
- [ ] Touch targets and tap areas are appropriately sized on mobile
- [ ] Text doesn't overflow or truncate unexpectedly at small sizes
- [ ] Breakpoints use the standard scale (480px / 768px / 1024px) — no one-off values without a reason

---

## Design Consistency

- [ ] All colors reference CSS custom properties — no hardcoded hex values
- [ ] All spacing uses the token scale — no arbitrary pixel values without justification
- [ ] Typography uses `--font-body` and `--font-heading` — no inline font stacks
- [ ] Repeated layout patterns are extracted into shared components or utilities
- [ ] Animations respect `prefers-reduced-motion`

---

## Code Quality

- [ ] No `eslint-disable` comments — fix the root cause instead
- [ ] No `useMemo` or `useCallback` added without a measurable reason
- [ ] No unused imports, variables, or dead code
- [ ] No unused files in `src/assets` or elsewhere
- [ ] Console is clean — no warnings or errors in production build

---

## Build & Deploy

- [ ] `npm run build` completes with no errors or warnings
- [ ] Environment variables are set in the deployment platform (not committed to the repo)
- [ ] `.env` files are in `.gitignore`
- [ ] The live URL loads correctly and API endpoints respond
- [ ] Vercel function logs show no runtime errors after deploy
