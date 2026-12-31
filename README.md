# CappyEchoCave – śpiewająca jaskinia

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyEchoCave na CappySoft.pl](https://cappysoft.pl/2026/12/23/cappyechocave/)

**Aplikacja: https://app.cappysoft.pl/CappyEchoCave/**

Kapibara Echo śpiewa krótką melodię, klasa ją powtarza, a jaskinia rozświetla się kryształami i otwiera przejście do kolejnej małej kapibary. Dla dzieci w wieku 5–9 lat, na tablicę, komputer, tablet i telefon.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Zabawy

- **Osiem komnat** z melodiami coraz dłuższymi: Wejście, Zjeżdżalnia, Kukułka, Trzy kryształy, Krople, Podziemne jezioro, Świecące grzyby i Komnata piosenek.
- **Samouczek kryształów** – przy pierwszej grze na kryształach pokazuje, co jest nisko, a co wysoko. Dziecko gra potem ze słuchu, a przycisk „Podpowiedz” pokazuje odpowiedź.
- **Ubierz Echo** – nakrycia głowy, opaski i słuchawki, dodatki oraz futerka w osobnych grupach, a do tego przycisk „Niespodzianka!”.
- **Pięć minut** – krótka wyprawa z trzema losowymi melodiami.
- **Ja jestem Echo** – dziecko śpiewa własną melodię, a klasa ją powtarza.
- **W górę czy w dół?** – słuchanie kierunku melodii.
- **Zaczarowane kryształy** – zapamiętywanie coraz dłuższej kolejności.
- **Stuk-puk** – powtarzanie rytmu klaskaniem albo na bębenku.
- **Kołysanka** – ciche śpiewanie usypia małe kapibary.
- **Świetliki** – swobodne śpiewanie i granie.
- **Wymyśl melodię** – układanie, zapisywanie i drukowanie własnych melodii.

Śpiewać można przez mikrofon albo grać na kryształach (dotyk, mysz, klawisze 1–8). Spacja to bębenek, P to pauza, Esc wraca. Nie ma punktów ani przegranej, a przycisk „Zalicz” otwiera przejście w każdej chwili.

## Jak działa ocena śpiewu

Liczy się kierunek melodii: w górę, w dół albo tak samo. Można śpiewać niżej, wyżej i nie całkiem czysto. Sprawdzano to na sztucznych głosach. Prawdziwa klasa i prawdziwy mikrofon mogą wymagać zmiany czułości w ustawieniach.

## Prywatność

Dźwięk jest przetwarzany tylko w przeglądarce. Echo klasy żyje kilka sekund w pamięci komputera, jest odtwarzane raz i znika. Nic nie jest zapisywane ani wysyłane. Echo klasy można wyłączyć. W przeglądarce zostają tylko ustawienia, odwiedzone komnaty i ułożone melodie.

## Testy

    node tools/test-ucho.js
    node tools/test-lektor.js
    node tools/test.js
    node tools/przegladarka.js

Ostatni wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyEchoCave/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
