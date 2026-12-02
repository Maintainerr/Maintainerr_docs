---
id: quick-start
slug: /quick-start
title: Quick start
description: Install Maintainerr, connect Plex, Jellyfin or Emby, and set up a first rule, checking what it matches before anything is deleted.
---

Five steps from install to a first cleanup rule. Each step links to the page with the details.

## 1. Install Maintainerr

Run it with Docker, Podman or Kubernetes, and keep its data folder, `/opt/data`, on a volume. See [Installation](./Installation.mdx).

Maintainerr has no login of its own. Use it on your local network or over a VPN. To reach it from the internet, put an authenticating reverse proxy in front of it first, as [Security](./Security.md) explains.

## 2. Connect your media server

Open `Services` and connect one media server: [Plex](./Configuration.md#plex), [Jellyfin](./Configuration.md#jellyfin) or [Emby](./Configuration.md#emby).

If Radarr or Sonarr manage your library, connect them too: [Radarr](./Configuration.md#radarr), [Sonarr](./Configuration.md#sonarr). A rule can then delete or unmonitor through them, and [Radarr and Sonarr actions](./Rules.mdx#radarr-and-sonarr-actions) shows what each action keeps or removes.

## 3. Add a rule

Open `Rules` and click `New Rule`. Name it, pick a library, and set the action to `Do nothing` for now, so nothing is deleted while you try it.

Add the conditions under `Rules`, as [Adding rules](./Rules.mdx#adding-rules) describes, or start from a ready-made rule: `Community` lists rules other people shared, and `Import` takes a rule as YAML. The [Plex](https://maintainerr.info/plex/), [Jellyfin](https://maintainerr.info/jellyfin/) and [Emby](https://maintainerr.info/emby/) pages on maintainerr.info each have two popular rules to import. Then click `Save`. The [Glossary](./Glossary.md) lists every value a rule can use.

## 4. Check what it found

Click `Run Rules` on the `Rules` page. It updates the collections of all active rules and deletes nothing. Open your rule's collection under `Collections` to see what it matched, and use [Test Media](./Test-Media.mdx) to see why an item did or did not match.

To keep an item, click `Exclude` on its card in the collection. That takes it out of the collection and stops the rule from adding it again.

## 5. Turn on the cleanup

When the collection holds what you expect, edit the rule and pick an action such as `Delete`. For actions that wait, `Take action after days` starts at 30, counted from when an item joined the collection, so anything already in it that long is eligible at the next collection run.

By default, rules run every 8 hours and collections are handled every 12 hours. An item that stops matching, for example because someone watched it, leaves the collection at the next rule run. If the collection run comes first and the item's days are up, the action can still happen, so use `Exclude` for anything you want to keep. More in [How it works](./Works.mdx) and [Collections](./Collections.md).
