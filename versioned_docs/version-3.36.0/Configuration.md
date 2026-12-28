---
id: configuration
slug: /configuration
description: Connect Maintainerr to your media server, Seerr or Ombi, Radarr, Sonarr, Sportarr, download clients, metadata providers and watch statistics services.
title: Configuration
---

All configuration is done inside the application. No extra config files are required.

When you first access the web UI, you should be redirected to the settings page. If that does not happen, try refreshing the page.

Service connections live under `Services` in the sidebar. That page lists every service as a card, grouped by what it does - media server, requests, library managers, metadata, watch statistics, downloads and notifications - and each card says whether that service is set up. Open a card to configure it, then use the row of logos along the top of the page to move between services. `Settings` holds the rest: `General`, `Logs`, `Jobs` and `About`. A `/settings/<service>` link lands on the same page under `/services`.

:::note Service URLs
Every service URL field expects a base URL starting with `http://` or `https://`. Any trailing slashes are removed for you when you save or test the setting.
:::

:::info Exposing Maintainerr to the internet
Maintainerr has no built-in login, so anyone who can reach it can read the credentials you enter below. Running it locally or reaching it over a VPN is fine and needs nothing extra. Only if you plan to put it directly on the internet, add an authenticating reverse proxy in front first - see [Security & Authentication](./Security.md).
:::

## General

These settings are OK for most installations.

| Setting               | Description                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Hostname              | The hostname or IP address of the host running Maintainerr                                                       |
| API key               | Maintainerr's API key. It is reserved for future use.                                                            |
| Display language      | The language the web UI is shown in. See [Translations](./Translations.md).                                      |
| Notification language | The language of the messages sent to your notification agents. See [Notifications](./Notifications.md#language). |

## Media Server

You need to configure one media server: Plex, Jellyfin, or Emby. Multiple media servers are not supported simultaneously. Pick it on the media server card under `Services`; that page also holds its connection settings.

Give Maintainerr an address of the media server that has no login page in front of it. When a web page answers instead of the media server, such as the sign-in page of a reverse proxy, Maintainerr counts the request as failed.

## Plex

Plex can be used as your media server connection.

When using a local Plex instance, make sure Plex's `Secure connections` network setting is set to `Preferred` instead of `Required`.

Maintainerr's normal Plex setup uses Plex authentication and server discovery instead of a manual host/port form.

After you authenticate with a Plex **admin** account, Maintainerr validates the token, loads the servers available to that account, and lets you choose from discovered connection candidates. This is the recommended setup because Maintainerr can use the discovered server details directly and keep automatic reconnection behavior enabled.

:::note
Proper DNS is preferred. Plex discovery and failover can depend on resolvable Plex endpoints, and Docker users in particular may run into intermittent connection or discovery problems when container DNS is unstable. If possible, make sure your environment has working DNS resolution for Plex-related hostnames and service names.
:::

| Setting / Control | Description                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Authentication    | Authenticate with Plex using an **admin** account. Until this succeeds, the Plex server controls stay disabled.                       |
| Server            | Shows the currently selected discovered server, or lets you choose one from the discovered server list.                               |
| Refresh icon      | Re-runs Plex server discovery for the authenticated account. Use this if the server list is stale or discovery failed the first time. |

`Test Connection` stays disabled until you are authenticated and have either selected a discovered server or enabled manual override with saved settings.

<details>
<summary>Server list is empty (VPS, cloud host, or custom networking)</summary>

Maintainerr only lists Plex servers that publish a **reachable** connection to plex.tv. If authentication succeeds but the server dropdown stays empty, Plex is most likely publishing only a `local` connection that Maintainerr (running elsewhere) cannot use. This is common when Plex runs on a **VPS / cloud host** or behind unusual networking, where Plex's automatic Remote Access cannot detect a public connection.

Fix it on the Plex side by publishing a reachable address:

1. In Plex Web, open `Settings → (your server) → Network` and click **Show Advanced** (top-right) to reveal `Custom server access URLs`.
2. Into that comma-separated field, add a reachable **HTTPS** URL, e.g. your server's `*.plex.direct` address: `https://<dashed-public-ip>.<hash>.plex.direct:32400`. The `.plex.direct` host keeps a valid certificate (a reverse-proxied domain with its own cert works too). Including the port is recommended; otherwise Plex falls back to your Remote Access port. You can usually copy the correct address from Seerr if it's connected to the same Plex server.
3. Save and restart Plex. On some Docker images this setting is an environment variable instead, e.g. `PLEX_ADVERTISE_URL` on the hotio image, in which case set it there (the in-app field is managed by that variable).

Back in Maintainerr, press the **Refresh icon** next to the server selector; the server appears in the list.

:::note
If Maintainerr and Plex share a Docker network, you can instead skip discovery and point Maintainerr at Plex's **internal** address (e.g. `http://plex:32400`) with manual connection override below.
:::

</details>

<details>
<summary>Advanced: manual connection override</summary>

Most users should leave this closed and use the normal Plex authentication and discovery flow.

If discovery does not give you the connection you want, open `Advanced Settings` and enable `Manual connection override`. That lets you enter the hostname, port, and TLS mode directly.

Manual mode is a fallback option:

- Plex authentication is still required.
- It overrides the discovered Plex connection.
- It disables automatic reconnection for that Plex entry until you switch back.

If you want Maintainerr to connect securely in manual mode, use your `*.plex.direct` URL as the hostname and enable TLS. You can usually copy the correct address from Seerr if that service is already connected to the same Plex server.

</details>

### Plex in a separate Docker stack

If Plex and Maintainerr sit on different Docker networks, for example because each has its own Compose stack, Plex advertises an address that only exists inside its own network. Authentication succeeds and the server may even be listed, but connecting to it always fails.

Add your server's LAN address, such as `http://192.168.1.10:32400`, to `Custom server access URLs` under `Settings → (your server) → Network` in Plex Web (click **Show Advanced** to reveal the field), then press the **Refresh icon** next to the server selector in Maintainerr.

## Jellyfin

Jellyfin can also be used as your media server connection.

| Setting      | Description                                                      |
| ------------ | ---------------------------------------------------------------- |
| Jellyfin URL | The domain name or local IP address of the host running Jellyfin |
| API key      | A Jellyfin API key generated from your Jellyfin server           |
| Admin User   | Test Connection to load the available admin users                |

## Streamystats

:::note
Streamystats is only available for Jellyfin users
:::

The `Services -> Streamystats` page only appears when Jellyfin is the active media server. Maintainerr reuses your saved Jellyfin API key for authentication, so you only need to provide the Streamystats base URL.

| Setting | Description                                                                                                       |
| ------- | ----------------------------------------------------------------------------------------------------------------- |
| URL     | The base URL of your Streamystats instance, such as `http://localhost:3000` or `https://streamystats.example.com` |

## Emby

Use your Emby server URL directly. Maintainerr supports either entering an API key manually or using `Sign in with Emby` to authenticate with an admin username and password and let Maintainerr populate the API key for you. Emby Connect is not supported because Maintainerr uses direct server authentication and does not implement Emby's cloud-based Connect flow.

| Setting    | Description                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Emby URL   | The domain name or local IP address of the host running Emby                                                                           |
| API key    | An Emby API key generated from `Dashboard -> Advanced -> API Keys`, or the token returned by `Sign in with Emby`                       |
| Admin User | Test Connection to load the available admin users, or use `Sign in with Emby` to populate the saved admin-user selection automatically |

## Seerr

Seerr configuration is required if you want to use Seerr-related rule parameters, remove Seerr requests, or see who requested media in pre-deletion notifications.

| Setting | Description                                                   |
| ------- | ------------------------------------------------------------- |
| URL     | The domain name or local IP address of the host running Seerr |
| API key | The API key from Seerr settings                               |

## Ombi

Ombi is a second request service alongside Seerr. Both can be configured at once. Ombi's configuration is required if you want to use Ombi-related rule parameters, remove Ombi requests, or see who requested media in pre-deletion notifications.

| Setting | Description                                                  |
| ------- | ------------------------------------------------------------ |
| URL     | The domain name or local IP address of the host running Ombi |
| API key | The API key from Ombi, under `Settings`, `Ombi`, `API Key`   |

Ombi holds one request per movie, and one request per user for a show, each covering the seasons and episodes that user asked for. That shapes what the rule properties answer, so read the [Ombi rules](./Glossary.md#ombi) in the glossary before you build a rule on them.

Once a request has gone available, Ombi never lists it as unavailable again. If you want the request removed when Maintainerr deletes the media, turn on `Force delete Ombi request` on the rule group - see [Creating rules](./Rules.mdx#general).

## Radarr

Radarr's configuration is required to use its parameters in rules and to remove or unmonitor movies.

Each Radarr instance is its own card on the page. Use `Add Radarr server` to add another.

| Setting     | Description                                                                                          |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Server Name | A friendly name to help identify the server                                                          |
| URL         | The base URL of the Radarr instance, such as `http://localhost:7878` or `https://radarr.example.com` |
| Base Path   | The URL base configured in Radarr, if one is set. Only editable once `URL` holds a complete address  |
| API key     | The API key from Radarr settings                                                                     |

## Sonarr

Sonarr's configuration is required to use its parameters in rules and to remove or unmonitor shows.

Each Sonarr instance is its own card on the page. Use `Add Sonarr server` to add another.

| Setting     | Description                                                                                          |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Server Name | A friendly name to help identify the server                                                          |
| URL         | The base URL of the Sonarr instance, such as `http://localhost:8989` or `https://sonarr.example.com` |
| Base Path   | The URL base configured in Sonarr, if one is set. Only editable once `URL` holds a complete address  |
| API key     | The API key from Sonarr settings                                                                     |

## Sportarr

Sportarr runs alongside Sonarr and Radarr, and all three can be configured at once. Sportarr's configuration is required to use its parameters in rules and manage sports leagues, seasons, and events. Maintainerr requires Sportarr 4.0.1022 or later.

Maintainerr matches a show to its league through the `sportarr` id the Sportarr media server agents
stamp on it, for example `lg-000278`. A library that has not been refreshed since those agents
started stamping it carries only the numeric alias they write into the tvdb namespace, and
Maintainerr resolves the league from that instead. Posters, backdrops and descriptions for those
shows come from the configured Sportarr connection. For a league none of your connections tracks,
Maintainerr can read that artwork from sportarr.net instead, which is off unless you set the
`SPORTARR_NET` environment variable to `on`. Nothing is requested from sportarr.net otherwise.

Artwork and descriptions are cached. `Refresh metadata` on the Sportarr server card drops that
cache, so the next view fetches them again.

| Setting     | Description                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------- |
| Server Name | A friendly name to help identify the server                                                           |
| URL         | The base URL of the Sportarr instance                                                                 |
| Base Path   | The URL base configured in Sportarr, if one is set. Only editable once `URL` holds a complete address |
| API key     | The API key from Sportarr settings                                                                    |

## Exclusion tag

When Maintainerr excludes an item, it can apply a protective tag to the matching Radarr movie or Sonarr series, so the \*arr instance carries a single source of truth for "do not touch". This covers both global and collection-scoped exclusions.

:::note
These settings sit on each Radarr and Sonarr server's own card, under `Services`. Every server is configured independently, with its own enable toggle, label, and removal policy. A collection-scoped exclusion tags the item on that collection's server only. A global one tags it on every configured server that has tagging switched on and tracks the item, each with that server's own label.
:::

| Setting                  | Description                                                                                                                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tag excluded content     | Apply the tag below to the matching movie/series whenever an item is excluded. Off by default.                                                                                                                                                    |
| Tag label                | The tag to apply, created on the \*arr instance if missing (default `dnd`). Lowercase letters, numbers, and hyphens only (`a-z`, `0-9`, `-`), with no leading, trailing, or repeated hyphens, which are the only characters Radarr/Sonarr accept. |
| Remove tag on un-exclude | Off by default, so a manually-set tag is never stripped. When on, Maintainerr removes only this label on un-exclude, and never while another exclusion still protects the item.                                                                   |

Tagging is best-effort: the tag is added or removed through the Radarr/Sonarr editor without replacing any other tags on the item, and a failure to reach the \*arr instance is logged without blocking the exclusion itself.

## Download Client

:::note
The `Services -> Download Client` page only appears once Radarr or Sonarr is configured.
:::

When media is removed through Radarr or Sonarr, Maintainerr can remove the matching completed download (and optionally its data) from your download client. Downloads are matched using the Radarr/Sonarr download history, so media removed without Radarr/Sonarr is left untouched.

Maintainerr supports qBittorrent and Transmission. Pick the client first, then enter the URL and credentials for that same instance.

| Setting                | Description                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Client                 | Choose `qBittorrent` or `Transmission`. Nothing is selected until you choose. An install that already had a download client when it upgraded keeps `qBittorrent`, the only client that existed before. Once a client is saved, switching to the other one clears the URL field because qBittorrent uses a WebUI base URL while Transmission uses the full RPC endpoint. |
| Delete downloaded data | When enabled, removing a download also deletes its files from disk. Turn this off if you cross-seed, so other torrents that share the data keep working.                                                                                                                                                                                                                |
| Fallback seeding ratio | Whether a download has finished seeding is decided by the client's own ratio or time limits first. This fallback ratio only applies when the client enforces no limit, and then only after 23 hours. A download that has seeded for 14 days is removed at any ratio.                                                                                                    |

### qBittorrent

:::note
Maintainerr matches downloads by the hash recorded in the Radarr/Sonarr download history, so point it at the **same qBittorrent instance Radarr/Sonarr use as their download client**, with the Web UI enabled (qBittorrent 4.3.4 or newer). Media grabbed through a different qBittorrent, or through a Usenet or other download client, won't be found and is left untouched.
:::

| Setting  | Description                                                                                                                                                                                                                                                           |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL      | The base URL of your qBittorrent WebUI, such as `http://localhost:8080` or `https://qbittorrent.example.com`                                                                                                                                                          |
| Username | The qBittorrent WebUI username. Leave blank if the WebUI bypasses authentication (e.g. _Bypass authentication for clients on localhost_), or when you use an API key.                                                                                                 |
| Password | The qBittorrent WebUI password, or an API key (qBittorrent 5.2 or newer, found under Options → WebUI → API Key). With an API key and a blank Username, Maintainerr sends the key with every request instead of logging in. Leave blank if authentication is bypassed. |

### Transmission

:::note
Point Maintainerr at the **same Transmission instance Radarr/Sonarr use as their download client**, with Transmission's RPC interface enabled. Use the full RPC endpoint, usually `http://localhost:9091/transmission/rpc`. Media grabbed through a different Transmission, or through a Usenet or other download client, won't be found and is left untouched.
:::

| Setting  | Description                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| URL      | The full Transmission RPC endpoint, such as `http://localhost:9091/transmission/rpc` or `https://transmission.example.com/transmission/rpc` |
| Username | The Transmission RPC username. Leave blank if RPC authentication is disabled.                                                               |
| Password | The Transmission RPC password. Leave blank if RPC authentication is disabled.                                                               |

How it works:

- Cleanup runs only for media that Radarr or Sonarr deletes. Maintainerr looks up the download that produced the files in the Radarr/Sonarr download history and removes that download from the selected client. Media removed directly from the media server (without Radarr/Sonarr), manually imported items, or items whose download history has been cleared are left untouched.
- Only collection actions that delete files trigger cleanup (**Delete**, **Unmonitor and delete files**). **Unmonitor and keep files** and **Change quality profile** never remove a download.
- **Seeding is decided by the selected client.** A download is only removed once the selected client says its own seeding goal is met. If the selected client enforces no seeding goal at all, Maintainerr removes the download once it has reached the **Fallback seeding ratio** and kept seeding for at least 23 hours, or once it has kept seeding for 14 days at any ratio. Seeding time is the client's own count, so time a download sat stopped does not count.
- **Separate download and library folders are handled automatically.** The download client deletes its own downloaded files while Radarr/Sonarr delete the imported library copy, so the common "downloads separate from the library" (hardlink/copy) setup is fully cleaned without Maintainerr needing to know any paths.
- For **Sonarr**, cleanup runs only on whole-show deletions. Season- and episode-level deletions are skipped on purpose, because a season-pack download can contain episodes you still want.
- For the supported torrent clients, if **Delete downloaded data** is on and another torrent shares the same downloaded files, Maintainerr removes only the torrent entry and keeps the data so the other torrent keeps working.
- Removal is best-effort: a failure to reach the download client never blocks the Radarr/Sonarr deletion itself, so treat it as cleanup assistance rather than guaranteed download-client reconciliation. For more advanced usage; look elsewhere.
- `Test Connection` verifies the URL and credentials against the selected client before saving.

:::note Troubleshooting: "403 Forbidden" after a successful login
A `403 Forbidden` on the connection test (or in the logs) means qBittorrent accepted the credentials but its Web UI security then blocked the request; it is **not** a wrong username/password. The usual cause is that Maintainerr and qBittorrent run on different IPs (e.g. separate Docker containers). In qBittorrent go to **Options → Web UI → Security** and add Maintainerr's IP or subnet to **"Bypass authentication for clients in whitelisted IP subnets"**. A reverse proxy or host-header validation can also cause it.
:::

## Metadata

Maintainerr has a `Services -> Metadata` page for poster, backdrop, and metadata-provider settings used across the UI.

This page is mainly useful when you want better artwork fallback, more reliable cross-provider ID resolution, or more control over which metadata source Maintainerr prefers.

| Setting          | Description                                                                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TMDB API key     | Optional. If you leave this empty, Maintainerr uses its built-in shared TMDB key. Add your own key if you want an isolated quota or your own TMDB account access. |
| TVDB API key     | Optional. Enables TVDB as an additional metadata source and fallback for ID cross-references. TVDB cannot be selected as primary until it is configured.          |
| Primary          | Chooses whether Maintainerr prefers TMDB or TVDB first when resolving posters, backdrops, and related metadata lookups.                                           |
| Refresh metadata | Clears cached metadata for that provider and asks your media server to refresh matching items that already have provider IDs stored.                              |

Typical usage:

- Leave TMDB on its default setup if you just want Maintainerr to work out of the box.
- Add a TVDB key if you want another source for artwork and metadata cross-references.
- Switch the primary provider if you prefer one source's results over the other.
- Use `Refresh metadata` after changing provider settings, when testing a new provider, or when provider artwork and IDs look stale.

The metadata refresh action runs in the background. It clears Maintainerr's cached provider responses first, then asks your configured media server to refresh items that are already linked to that metadata provider.

In practice:

- changing the API key or primary provider affects future metadata lookups
- `Refresh metadata` is the manual "re-check existing linked items" action
- refresh may take longer on larger libraries because Maintainerr asks the media server to refresh existing items that already have matching provider IDs

## Tautulli

:::note
Tautulli is only available for Plex users
:::

Tautulli's configuration is required to use its parameters in rules.

| Setting | Description                                                      |
| ------- | ---------------------------------------------------------------- |
| URL     | The domain name or local IP address of the host running Tautulli |
| API key | The API key from Tautulli settings                               |

## Tracearr

Tracearr's configuration is required to use its watch history parameters in rules. Maintainerr requires Tracearr 2.7.0 or later.

:::note
Tracearr does not backfill media-server history. Rules see the plays Tracearr recorded after it was connected to your media server, plus any history it imported, for example from Tautulli.

Maintainerr takes the oldest play Tracearr has for your server, imported plays included, as the start of its history, and logs it as `Tracearr history starts at <date>` when that history loads for a rule run. An item added to your media server before that date, with no plays on that Tracearr server, could have been watched before Tracearr's history begins. The Tracearr properties that apply to it read as unknown, so neither `not exists` nor `before` matches it, and Maintainerr keeps it. For those items, use your media server's own properties, such as `Newest episode view date`, which have no such cutoff.

Tracearr keeps a play under the media server's id of the item. A movie that was removed and added again gets a new id, so the plays of its earlier copy stay behind. When a copy of a movie was played and the media server no longer has it, or has it only in its trash, every other copy of that movie that has not been watched reads as unknown in the Tracearr properties, a copy that was in the library all along included. A rule skips it then, and Maintainerr keeps it, until a play of that copy counts as viewed. Maintainerr finds the other copies by their TMDB, IMDb or TVDB id, or by title unless their ids differ.

On Jellyfin, Tracearr can record a play without a season number. Maintainerr then goes by the season's id. If the play has neither, Maintainerr looks up which season its episode belongs to. While it cannot read those episodes from the media server, the Tracearr properties of the season read as unknown. When the media server no longer has the episode, such a play counts for the show only.
:::

| Setting         | Description                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------- |
| URL             | The base URL of your Tracearr instance, such as `http://localhost:3000` or `https://tracearr.example.com`             |
| API key         | The API key from Tracearr, under `Settings`, `General`, `API Key`                                                     |
| Tracearr server | Only shown when Tracearr has more than one server of your media server's type. Otherwise Maintainerr picks it for you |

Maintainerr uses the Tracearr server that tracks your media server. Watch history belongs to one media server, so the wrong Tracearr server matches nothing and every Tracearr rule reads as unwatched.

- Saving is refused if no Tracearr server matches, or if the one you picked tracks a different media server. Add your media server in Tracearr and let it sync a library first.
- Point Maintainerr at a different media server, even another one of the same type, and the choice is checked again and cleared if it no longer fits.
- Every run checks the server before reading its history. If that fails, Tracearr rule values are unavailable for that run and the log says why, instead of the rules reading as watched by nobody.

`Test Connection` checks the URL and the API key. The server is checked when you save.

If a Tracearr rule reports 0 views on something you know was watched, see [Tracearr rules always say 0 views](./Common.md#tracearr-rules-always-say-0-views) under Common Problems.
