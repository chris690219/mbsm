# Sprawozdania i referencje (strona „O nas”)

Na dole strony „O nas” są dwa rozwijane foldery. Ich zawartość jest w `src/documents.ts`.

## Nowe sprawozdanie
1. PDF zapisz jako `public/dokumenty/sprawozdanie-RRRR.pdf` (skany skompresuj, najlepiej poniżej 3 MB).
2. Dopisz rok na początku listy `reportYears`.

## Inny dokument w tym samym folderze (np. decyzja)
1. PDF zapisz w `public/dokumenty/`.
2. Dopisz pozycję w `officialDocuments`: `file`, `date` i `label` w PL i EN. Pojawi się pod statutem.

## Nowe referencje, podziękowanie lub wyróżnienie
1. Skan lub zdjęcie (jpg/png) zapisz w `src/assets/references/RRRR-MM-od-kogo.jpg`.
2. Dopisz pozycję w `references`: `date` (RRRR-MM-DD, RRRR-MM albo RRRR), `from` (od kogo), `text` (cytat lub jedno zdanie), `alt` (co widać). Teksty w PL i EN.
3. Drugi obraz do tej samej pozycji (np. dyplom do zdjęcia statuetki): pole `extra` (`image`, `link`, `alt`).

Kolejność (od najnowszych) i liczba dokumentów na folderze ustalają się same. Przykładowy prompt: „Dodaj referencje od Gminy Kosakowo, skan w załączniku”.
