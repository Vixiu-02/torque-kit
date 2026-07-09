# TorqueKit

Konwerter jednostek + kalkulator sekwencji dokręcania śrub dla warsztatu.
React + TypeScript + Vitest + pełny pipeline CI/CD (GitHub Actions).

**Projekt zrobiony pod CV** — nacisk na jakość inżynierską (testy, typy, lint,
CI), nie tylko na UI.

## Funkcje
- Konwersje: Nm ↔ ft-lb, bar ↔ psi, mm ↔ cale, °C ↔ °F
- Kalkulator sekwencji dokręcania śrub (wzorzec gwiazdy) z wizualizacją SVG
  i podziałem na przejścia momentu (50/100%, 50/80/100%)
- Historia przeliczeń w localStorage

## Stack i jakość
- **React 19 + TypeScript** — pełne typowanie, zero `any`
- **Vitest + Testing Library** — 44 testy, ~98% coverage (logika + komponenty)
- **oxlint** — szybki lint (rules-of-hooks, react best practices)
- **Prettier** — spójne formatowanie
- **GitHub Actions** — dwa workflowy:
  - `ci.yml`: format check → lint → typecheck → test z coverage → build (na każdy push/PR)
  - `deploy.yml`: automatyczny deploy na GitHub Pages po zielonym CI na `main`

## Start lokalnie
```bash
npm install
npm run dev
```

## Wszystkie komendy
```bash
npm run lint            # oxlint
npm run typecheck        # tsc --noEmit
npm run test             # vitest run
npm run test:coverage    # vitest run --coverage
npm run format            # prettier --write
npm run format:check     # prettier --check
npm run build             # tsc -b && vite build
```

## Deploy
Repo na GitHubie jako `torque-kit` (albo zmień `base` w `vite.config.ts`
i `homepage` w `package.json` na własną nazwę):
```bash
git init
git remote add origin https://github.com/vixiu-02/torque-kit.git
git add -A && git commit -m "init"
git push -u origin main
```
Ustawienia repo → **Settings → Pages → Source: GitHub Actions**
(workflow `deploy.yml` zrobi resztę automatycznie po pushu do `main`).

## Co warto podkreślić w CV / rozmowie
- Świadomie wybrany zakres logiki biznesowej pod testy jednostkowe (czyste
  funkcje, bez side-effectów) — `src/lib/`
- Pipeline rozdzielony na dwa joby: jakość kodu (CI) i deploy — deploy czeka
  na zielony CI, nie jedzie "na ślepo"
- Coverage thresholds w konfiguracji Vitest (nie tylko test — też próg jakości)
