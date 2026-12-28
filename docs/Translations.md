---
id: translations
slug: /translations
description: Pick the language of the Maintainerr web UI and its notifications, and help translate them.
title: Translations
---

The Maintainerr web UI can be shown, and its notifications sent, in your own language. The translations come from the community, through [Weblate](https://hosted.weblate.org/engage/maintainerr/).

## Pick your language

Open `Settings -> General`, choose a language under `Display language`, and press `Save`.

- The choice is stored in your browser, not on the server. Everyone who opens Maintainerr picks their own language, and every browser and device is set separately.
- Until you pick one, Maintainerr follows the language your browser asks for.
- Anything not translated yet falls back to English.

The language of the messages Maintainerr sends is the `Notification language` on the same page. The server writes each message once for everyone, so this choice is stored on the server. See [Notifications](./Notifications.md#language).

## Available languages

| Language           | Code      |
| ------------------ | --------- |
| English            | `en`      |
| Čeština            | `cs`      |
| Dansk              | `da`      |
| Deutsch            | `de`      |
| Español            | `es`      |
| Français           | `fr`      |
| Italiano           | `it`      |
| Magyar             | `hu`      |
| Nederlands         | `nl`      |
| Norsk bokmål       | `nb`      |
| Polski             | `pl`      |
| Português          | `pt`      |
| Português (Brasil) | `pt-BR`   |
| Română             | `ro`      |
| Suomi              | `fi`      |
| Svenska            | `sv`      |
| Русский            | `ru`      |
| 繁體中文           | `zh-Hant` |

English is the source language and is always complete. The other languages are still being worked on, and how much is done depends on how far their translators have got. The web UI and the notifications are translated separately, so one can be further along than the other.

## Help us translate Maintainerr

Every language on the list needs help, and you do not have to sign up for much. Translate five strings today, and they go out with the next release to everyone who runs Maintainerr in your language.

It all happens on [Weblate](https://hosted.weblate.org/engage/maintainerr/). Pick your language, sign in, and type the words in your browser. There is nothing to install, no git, and no pull request. Stop whenever you like, and the next person carries on where you left off.

- Not sure how to word something? Leave a comment on that string in Weblate. Skipping it is fine too - a missing translation is shown in English, so nothing breaks.
- If the English text has a placeholder such as `{count}`, keep it in your translation. Weblate warns you when one is missing, and the same check runs again before the translation is accepted.
- Missing a language? Start it on Weblate. It appears in Maintainerr's language lists once a maintainer has merged it and it is released. Languages written from right to left are not supported.
- Weblate gathers the finished work and opens a pull request on the Maintainerr repository. A maintainer reads it, and your words ship with the next release.

Thank you. Every string helps someone use Maintainerr in the language they think in.
