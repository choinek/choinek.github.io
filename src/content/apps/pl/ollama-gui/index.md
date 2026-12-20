---
name: ollama-gui
url: https://ollama-gui.chojnicki.link/
label: Lokalne AI
description: "Przeglądaj, pobieraj, uruchamiaj, twórz, kopiuj i usuwaj lokalne modele Ollama z poziomu przeglądarki."
cover: ./cover.webp
coverAlt: "Ekran startowy ollama-gui bez połączonego serwera Ollama: menu boczne (Models, Pull, Running, Chat, Create, Embed), status “Not connected” i komunikat z poleceniami, które pozwalają stronie połączyć się z Ollamą."
order: 4
---

## Co robi

ollama-gui to interfejs w przeglądarce do modeli na Twoim własnym serwerze Ollama. Możesz w nim przeglądać, pobierać, uruchamiać, tworzyć, kopiować i usuwać lokalne modele. Menu boczne ma pozycje Models, Pull, Running, Chat, Create i Embed.

## Jak używać

1. Uruchom Ollamę na swoim komputerze poleceniem `ollama serve`. Strona domyślnie łączy się z `http://localhost:11434`.
2. Zezwól w Ollamie na żądania z adresu aplikacji, ustawieniem `OLLAMA_ORIGINS`. Ekran startowy pokazuje polecenie dla macOS, Linuksa i Windows. Potem uruchom Ollamę ponownie.
3. Wybierz „Retry connection”. Twoje modele pojawią się w sekcji Models.
4. Nie masz pod ręką serwera? „Explore with demo data” albo przełącznik Demo w prawym górnym rogu pokazuje aplikację z przykładowymi danymi.

## Warto wiedzieć

- Aplikacja informuje, że przeglądarka rozmawia z Ollamą bezpośrednio i nic nie przechodzi przez serwer pośredniczący.
- Bez dostępnego serwera Ollama pokazuje „Not connected” i instrukcję konfiguracji, jak na zrzucie ekranu powyżej.
