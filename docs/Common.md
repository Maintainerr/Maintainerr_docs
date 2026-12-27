---
id: common
slug: /common
description: "Troubleshooting common problems: a spinning circle on load, a page that looks stuck, missing TVDB or TMDB ids, items not removed, and Tracearr showing 0 views."
title: Common Problems
---

:::note
These suggestions will not solve every issue, but they cover the most common problems people run into. If you try the steps below and still cannot get Maintainerr working as expected, reach out on [Discord](https://discord.maintainerr.info).
:::

## Spinning Circle

**Problem:** I have installed Maintainerr, but when I open the page all I can see is a spinning circle.

This is usually a permissions problem. The container runs as user `1000` by default, and the host directory mounted to `/opt/data` often does not allow that user to read or write correctly.

:::tip Fix

- Check the logs with `docker logs -f maintainerr` and look for permission-related errors.
- Update ownership on the mounted data directory: `sudo chown -R 1000:1000 <host-directory for /opt/data>`

:::

## Webpage is stuck

**Problem:** When I open the page for the first time, I can click on things but nothing happens.

When Maintainerr loads for the first time, it is supposed to redirect you to the initial media server settings page. Sometimes that redirect does not happen, which makes the page look stuck.

:::tip Fix
Refresh the page.
:::

## TVDBid or TMDBid errors

**Problem:** My logs contain warnings about missing `TVDBid` or `TMDBid`, such as:

`[maintainerr] | 01/10/2024 14:20:52 [WARN] [SonarrGetterService] [TVDB] Failed to fetch tvdb id for 'Some TV Show'`

This is usually caused by bad or incomplete metadata on the affected item in your media server. Maintainerr relies on that metadata to match the exact same movie or show in Sonarr, Radarr, Seerr, or Tautulli.

:::tip Fix
There is not a reliable fix yet. The issue usually originates from your media server metadata and the IDs it assigns, or fails to assign, to the item.

If your media server has a metadata refresh or rematch option for the affected item, you can try that, but it is not guaranteed to resolve the problem.
:::

Maintainerr also checks those ids against the item's year on the media server. A provider that finds the id and gives a release year within one year of the item's confirms the ids. When a provider gives a year more than one year off, no other configured provider confirms them, and no two providers agree on another year, the ids are rejected: the item has no Radarr, Sonarr, Seerr or Ombi values, and the log says `Rejected direct provider IDs`. A wrong year or a wrong match on the media server is the usual cause. When the item or the provider that finds the id has no year, the ids are taken without this check.

## Deleting Items

**Problem:** I set `Take action after days` to `0`, but nothing is being removed.

`0` is supported, but actions are still processed by the `Collection Handler` scheduled task. That means the item will not be handled immediately when you save the rule.

:::tip Fix
If `Take action after days` is set to `0`, the action will run when one of these happens:

- You manually click `Handle Collections`
- The next `Collection Handler` task runs on its normal schedule

So `0` means "no waiting period before eligibility," not "take action instantly at save time."
:::

## Tracearr rules always say 0 views

**Problem:** My Tracearr rules report 0 views on items I know have been watched, and Tracearr itself shows the plays.

Maintainerr reads watch history from exactly one Tracearr server: the one that tracks the media server Maintainerr is connected to. Plays that Tracearr recorded against any of its other servers are not counted.

So when the viewing happened on a different server, the rule returns 0 views for an item added after Tracearr's history begins. That 0 is a real answer and not a failure, which means nothing appears in the log and the rule acts on it. A rule that removes items nobody has watched will go ahead and remove them.

If you run two media servers over the same files and watch on both, Maintainerr counts only the server it is connected to. There is no way to combine the two.

:::tip Fix

- Check which server is selected under `Settings`, `Tracearr`, `Tracearr server`.
- Connect Maintainerr to the media server where the watching actually happens.
- If the watching really is split across two servers, Tracearr rules cannot give a complete answer, so do not let a deletion rule depend on them alone.

:::

:::note
Tracearr has no history from before it was connected to your media server, unless it imported some. An item added before Tracearr's history begins, with no plays on that Tracearr server, reads as unknown rather than 0 views: the Tracearr properties that apply to it have no value, and Maintainerr keeps it. See [Tracearr](./Configuration.md#tracearr) under Configuration.
:::

## Pre-made Rules

**Problem:** Is there a set of pre-made rules I can use as a starting point?

Yes. When creating a new rule, use the `Community` button to browse rules uploaded by other users. There is a voting system to help surface popular or useful entries, but community rules are not reviewed or guaranteed to work as advertised.

:::tip Location
![Community Button](/img/community_button.png)
:::

## Status of Services

**Problem:** Community Rules will not load, or the Feature Requests page is unavailable.

Some Maintainerr services are self-hosted and others are hosted externally. Downtime can happen even though we try to keep it minimal.

:::tip Check Status
You can check the current service status at [status.maintainerr.info](https://status.maintainerr.info).
:::
