# Kornets Hälso Spa

Webbplats för Kornets Hälso Spa – massage, hudvård och mindfulness på Södermalm i Stockholm.

## Utveckling

```bash
npm install
npm run dev
```

## Bygge

```bash
npm run build
npm run preview
```

## Kvalitet

```bash
npm run lint
```

## Omdömen från Bokadirekt

Kör `node scripts/import-bokadirekt-reviews.mjs` för att uppdatera omdömena och betygssammanställningen. Importen hämtar offentliga textomdömen utan kundnamn. Granska den uppdaterade `src/components/bokadirekt-reviews.json` och publicera webbplatsen på nytt. Omdömenas relativa datum räknas ut på sidan och behöver inte uppdateras manuellt.
