# Sprawozdania i referencje (strona „O nas”)

Na dole strony „O nas” są dwa rozwijane foldery. Ich zawartość jest w `src/documents.ts`.

## Nowe sprawozdanie
1. PDF zapisz jako `public/dokumenty/sprawozdanie-RRRR.pdf` (skany skompresuj, najlepiej poniżej 3 MB).
2. Dopisz rok na początku listy `reportYears`.

## Nowe referencje, podziękowanie lub wyróżnienie
1. Skan lub zdjęcie (jpg/png) zapisz w `src/assets/references/RRRR-MM-od-kogo.jpg`.
2. Dopisz pozycję w `references`: `date`, `from` (od kogo), `text` (cytat lub jedno zdanie), `alt` (co widać). Teksty w PL i EN.

Liczba dokumentów na folderze liczy się sama. Przykładowy prompt: „Dodaj referencje od Gminy Kosakowo, skan w załączniku”.
