---
id: collections
slug: /collections
description: Information about collection generation, media server syncing, and manual actions.
title: Collections
---

A collection is auto generated when defining a rule. A collection holds all media that either got picked up by the handling of the corresponding rule or got manually added.

When the specified amount of days that media must live in the collection is passed, the collection handler job will perform the necessary cleanup actions.

:::note Collection Handling
Collection handling is a batch process that runs every 12 hours. You can manually trigger it with the `Handle Collections` button on the Collections page.
This runs each collection's configured action (such as delete, unmonitor, or do nothing), but it does not remove items from collections on its own.

     A collection's own page has a `Handle Collection` button that does the same for that collection only. Items that are not due yet, postponed, excluded, or playing stay. The button is missing on an inactive collection, on one with `Do nothing`, and on one without `Take action after days`, unless its action changes the quality profile. While a handling run is going on the button is off, and a scheduled run that falls due meanwhile is skipped.
     If a rule-managed item is still in the collection but its most recent rule evaluation failed, Maintainerr skips the automatic handling action for that item until the rule can be evaluated cleanly again. The same goes for an item the rule no longer matches when the media server did not confirm its removal: it stays in the collection and is skipped until the removal succeeds or the rule matches it again. Manually added items are still eligible for handling, unless an exclusion covers them. That means an exclusion for this collection or a global one, and excluding a show or season covers everything inside it.
     When a delete-style action removes files, Maintainerr also prunes that media from any other Maintainerr-managed collections that still list it. This prevents already-deleted items from being re-processed while Jellyfin or Emby are still catching up on their next library scan.
     After a Radarr, Sonarr, or Sportarr delete that removes files, Maintainerr also asks the media server to rescan that item's folder so the orphan disappears sooner. This uses the media server's own path, so unlike leftover-folder cleanup it does not need a matching bind mount or path mapping in the Maintainerr container.
     If eligible media is actively being streamed, Maintainerr defers it to the next collection-handler run instead of acting on it mid-playback. This is a best-effort snapshot taken once per run, so playback that starts later is only protected on the following pass.

:::

## Media Server

A collection will be reflected in your media server when it contains media. When no media is present, there's no use of having it in your media server. The collection's title and description will be the same as the one in Maintainerr.

If the `Show on home` option was checked, the collection will be shown on all users' home screens. This allows you to create, for instance, a 'Leaving soon' list.

The `Keep in Maintainerr only` option on a rule group turns this off for that one collection. Maintainerr then creates nothing on your media server and syncs nothing to it, so there is no collection there to browse or to add media to by hand. The collection still works everywhere else in Maintainerr: rules pick up media, the deletion countdown runs, and actions, overlays, and \*arr tags all apply. See [Creating rules](./Rules.mdx#general).

## Collection items sort

When Plex is your configured media server, the rule group or collection form can also save a `Collection items sort` value for Maintainerr-managed collections.

- This is a Plex-only feature. Jellyfin and Emby do not expose a safe collection reorder API, so the sort control is not available there.
- `Default (no custom sort)` leaves the collection order alone.
- The options are delete soonest or latest, title, date added, air date or release date, rating, and watch count. `Date Added` is the date the item was added to your media server, which is the same order the server itself uses.
- Saving a new or changed sort applies it to Plex immediately; you do not need to wait for the next collection add cycle.
- Air date / release date, date added, rating, watch count, and delete soonest / latest sorts break ties by title so Plex keeps the same order you see in Maintainerr.

:::note
Turning the custom sort back off does not restore Plex's previous order automatically. If you want the old order back, change it directly in Plex.
:::

`Manual Added First` and `Excluded First` are not in that list. They change the order you see inside Maintainerr, on the `Overview` page and on a collection's `Media` tab, and Maintainerr never sends them to your media server. Your media server has no idea which items you added by hand or excluded, so it cannot sort by them.

A `Studio` sort is available on those two views and on a collection's `Exclusions` tab, on Plex, Jellyfin, and Emby.

On those views, `Least Watched` starts with the items that have no plays, on Plex, Jellyfin, and Emby. The counts are those of the account Maintainerr uses on your media server, so an item another user played can still come first.

With [Tracearr](./Configuration.md#tracearr) set up, those views also sort by how often and how long something was played: `Most Played (Tracearr)`, `Least Played (Tracearr)`, `Most Watch Time (Tracearr)` and `Least Watch Time (Tracearr)`. They count every play of every user in Tracearr's history, as of the last rule run that read it. Until a rule has read the history, the sort reads it by itself and uses it for up to a day. An item whose total is not known comes last in both directions, for example one that was added before Tracearr's history begins and has no plays, or a season of a show with a play that names no season. When Tracearr has no history to give, Maintainerr tells you and goes back to the default order. These sorts are never sent to your media server.

`Recently Added` on a collection's `Media` tab, offered when the collection has no `Take action after days`, lists the newest members first. `Recently Excluded` on its `Exclusions` tab lists the newest exclusions first.

## Calendar and overlays

Collections power additional Maintainerr views beyond cleanup.

- The [Calendar](./Calendar.md) page shows when collection media is scheduled to reach its configured action date.

For overlay setup and behavior, see [Overlays](./Overlays.md).

## Custom Poster

Maintainerr can store one custom poster per Maintainerr-managed collection and push it to the current media server. The stored file survives normal collection recreation, so you don't need to re-upload artwork after Plex, Jellyfin, or Emby drops a collection and Maintainerr creates it again.

The poster picker is available in the rule group's edit modal once the collection exists in Maintainerr, so a cloned rule group gets it after its first save.

- Uploads accept JPEG, PNG, or WebP up to 500 KB. The image is normalized to JPEG before being stored.
- The poster is pushed to the media server immediately on upload when the collection has a live media-server id. If the live push fails or the collection has no live id yet, the local file is still kept and pushed automatically when Maintainerr next recreates the collection.
- Clearing a poster removes Maintainerr's stored file and sends a best-effort metadata refresh request to the media server. Whether the server replaces the artwork depends on its configured metadata/image agents.
- Deleting a Maintainerr collection also removes its stored poster file.
- If you switch media servers with `migrateRules: true`, Maintainerr keeps the same collection ids, so stored posters stay mapped correctly and are pushed again when the recreated collection gets its new live media-server id.
- If you switch media servers with `migrateRules: false`, Maintainerr deletes those collections and removes their stored poster files as part of the cleanup.

:::note One-shot writer
Maintainerr writes the poster on upload and on collection recreation, then stops. It does not poll or reapply on a schedule, so it won't fight other artwork tools (e.g. Kometa, Posterizarr) or manual changes made directly in Plex, Jellyfin, or Emby after the upload.

:::

### Poster API behavior

The collection-poster endpoints live under `/api/collections/:id`.

- `GET /poster` returns the stored JPEG when a custom poster exists, or `404` when none has been saved yet
- `POST /poster` accepts a multipart upload with file field `poster` and returns `{ pushed, attempted }`
- `DELETE /poster` returns `{ cleared, refreshRequested }`

`attempted: false` means Maintainerr saved the poster locally but did not try a live media-server upload because the collection had no live media-server id yet, or the current media server was unavailable. `refreshRequested` only reports whether Maintainerr sent the best-effort metadata refresh request after clearing the poster; it does not guarantee that the media server will replace the artwork.

## Manual actions

### The `Add / Remove Media` modal {#add-remove-media-modal}

Every manual collection and exclusion change runs through one modal. Click `Select items` in the action bar to enter selection mode, check the media you want, then click `Add/Exclude selected`. It is available on the `Overview`, on a collection's `Media` tab, and on a collection's `Exclusions` tab.

All three offer the same actions. On a collection page the `Collection` list starts on that collection, and you can switch it to another one or to `All collections`.

Pick an `Action` in the modal:

| Action                   | Effect                                                                       |
| ------------------------ | ---------------------------------------------------------------------------- |
| `Add to collection`      | Add the selection to the collection you pick                                 |
| `Remove from collection` | Remove the selection from the collection you pick, or from every collection  |
| `Add exclusion`          | Exclude the selection from one collection, or from all of them               |
| `Remove exclusion`       | Drop the selection's exclusions for one collection, or all of its exclusions |

- Every action except `Add to collection` can also target `All collections`. An add needs one collection to add to.
- A show selection can target a show, season, or episode collection, a season selection a season or episode one, and a movie selection a movie collection.
- On Plex, a collection only holds items from its own library, so the `Collection` list shows that library's collections and an add from another library is refused. Jellyfin and Emby collections take any library, so all of them are offered.
- You can add search results and items from the `All` list on the `Overview` to a collection too. Both cover every library, so Maintainerr takes the library from the items you picked. On Plex, if they are not all from one library, only the exclusion actions are left.
- If your selection mixes media types, no collection can take it, so only `Add exclusion` and `Remove exclusion` are offered.
- Select exactly one show and you can narrow the action to specific `Seasons`, and from there to specific `Episodes`. The show stays the entry point, so you can still undo the change through the show later.
- There is no cap on how many items you can select. Maintainerr sends them to the server 25 at a time, so a large selection becomes several requests rather than one.
- Maintainerr reports a result for each item. If some fail, it tells you which ones and why, and still handles the rest.
- Anything that affects every collection asks you to confirm first.

:::warning
Removing media from a collection does not stop your rules from putting it back on the next run. Add an exclusion as well if you want it to stay out.
:::

### Adding

Select the media on the `Overview` page and choose `Add to collection`. With more than one library, the library menu there has an `All` option that shows the movies and shows of every library in one list. Manually added items are ignored by the rule processor and carry a [`MANUAL` badge](#manual-membership-badge).

### Removing

Choose `Remove from collection`, then pick a collection, or `All collections` to take the selection out of every collection it is in.

To take a single item out and keep it out, open the collection from the `Collections` page and click `Exclude` on its card, as [Excluding](#excluding) describes.

### Postponing deletion

Use `Postpone` from an item's collection details to delay its scheduled action by a whole number of days. If the item is already overdue, the delay is counted from today, so the next collection-handler run will not act on it immediately.

### Excluding

Select the media and choose `Add exclusion`. Pick a single collection to scope the exclusion to that collection's rule group, or `All collections` to exclude it everywhere. `Remove exclusion` works the same way. Excluding a show or season also covers everything it contains.

Excluding also removes the selection from the collections it covers: the one you picked, or every collection when you exclude everywhere. The confirmation says so first.

If a collection or rule run is busy, an exclusion waits up to 30 seconds for it to finish, so it cannot land while the run is acting on the same item. If the run is still going after that, Maintainerr asks you to try again. Removing an exclusion never waits.

An exclusion tied to one specific collection / rule group only applies there. Other rule groups can still add or act on the same item unless you exclude it globally.

Adding a global exclusion removes that item's existing collection-specific exclusions, and the confirmation dialog lists which ones it will drop. If you later remove the global exclusion, those narrower exclusions are not restored automatically.

A movie exclusion can follow the movie when the media server gives it a new id, for example after its file is replaced. This needs the movie's TMDB id and file, which Maintainerr records when the exclusion is made and when a movie rule run the exclusion applies to lists the movie. A movie rule run then moves a global exclusion, or one of its own rule group, to the one listed movie with the same TMDB id in the same folder, once Maintainerr can confirm the old id is gone. If the media server still returns the old id, the exclusion stays on it. While Maintainerr cannot tell, or cannot make the move safely, for example while the old id is still in a collection, the run neither adds that movie to the collection nor handles it.

When Maintainerr knows the item's media type, the `Exclusions` tab lists an exclusion whose item the media server does not return by its file name, or its id when no file is recorded, with an `Unavailable` badge, so you can remove it. Maintainerr keeps a movie exclusion whose movie is gone. Other exclusions are removed by the daily `Rule Maintenance` task once the media server confirms their item is gone.

When media carries a global exclusion, an `EXCL` badge sits in the bottom-left corner of the card, on the `Overview` and on a collection's own pages. Hover or tap the card to read its title and summary and the badge is hidden along with the rest of the artwork. The badge shows on the excluded item and everything inside it. When you excluded seasons or episodes through their show, the show carries it too, but its other seasons and episodes do not.

Collections also have a dedicated `Exclusions` view. Open a collection, then switch to the `Exclusions` tab to review everything excluded from that collection, sort the list, and open the same media test flow from the collection context.

On a collection's pages, the button on each card manages that collection's exclusions:

- on the `Media` tab it reads `Exclude`: it adds an exclusion for that collection first and then removes the item, so rules do not add it back
- on the `Exclusions` tab it reads `Remove` and drops that exclusion
- removing a global exclusion shows a warning because it affects every collection, not just the one you are viewing

If you enable [exclusion tagging](./Configuration.md#exclusion-tag) for Radarr or Sonarr, excluding an item also applies a protective tag to the matching movie or series so your \*arr instance knows not to touch it. This covers both global and collection-scoped exclusions.

If you open the media details modal, Maintainerr also shows where the item is excluded from. That modal is informational for exclusions; exclusion changes are made from the selection actions or the collection views.

For collection items that are still eligible for action, the media details modal also shows a `Trigger Rule Action` button.

- it runs the collection's configured action for that single item immediately instead of waiting for the normal collection schedule
- the confirmation dialog tells you which action will run, such as delete, unmonitor, or change quality profile
- on success, the item is removed from the collection right away

This button is only shown when the collection has a real action configured and the item is not excluded. It works on items the rule added and on items you added by hand. Maintainerr refuses it for an item that has been excluded in the meantime, and for one the collection only lists for another rule group. The [check right before an action](./Rules.mdx#the-check-right-before-an-action) applies here too.

### Media details

The media details modal has a `Files and Storage` panel: the item's size, its number of files and its path, with a button that copies the path. A movie or an episode shows its own files. For a show or a season, click `Calculate` to add up its episodes. `At least` in front of a number means the media server did not list every file or size, so the real total can be higher. Files with the same path count once, such as one file that holds two episodes. A path the media server gives as a web address, such as the stream of a `.strm` file, is never shown, because it can hold a password.

Next to the heading of that panel is a link to the item's own page in Radarr or Sonarr. With several servers there is one link, named after the server, for each one that has the item. A season or an episode links to its show, because Sonarr has no page of its own for those. A server that does not have the item, or does not answer within five seconds, gets no link. The links use the URL saved for the server, without a username or password in it, so they only open where your browser can reach that URL.

When Tautulli, Tracearr or Streamystats is set up, the modal also shows its watch statistics for the item. `Show all N users` lists everyone who played it, past the first five. Streamystats also shows the total watch time, and counts an episode as played, and a season as started, as soon as anyone has played part of it.

### Data syncing from media server

If media is added to the collection outside of Maintainerr, it will be added to the associated Maintainerr collection. These manually added items will be ignored by the rule processor. This is separate from the `Custom collection` option, which controls whether Maintainerr owns the collection itself.

If you delete media from the collection outside of Maintainerr, it will be removed from the corresponding Maintainerr collection. However, if the media still matches your rules, it will be re-added to the collection in subsequent rule processing cycles.

If a media-server add or remove does not return an answer, Maintainerr keeps the change pending and reconciles it later. After an unanswered add, it first reads the collection once, for up to 30 seconds. When every item without an answer is there, those adds count as answered: the items belong to the rule group that added them, or count as added by hand when you added them. Otherwise Maintainerr does not immediately treat it as a manual member. When an automatic rule group made the add, neither does another rule group that uses the same collection: the item counts as the adding group's until that group's next run.

When a custom collection was deleted on the media server, its rule group keeps its members as they are. Emby answers a read of a deleted collection with its libraries, which Maintainerr counts as a failed read, so it never takes them in. The daily `Rule Maintenance` task removes any library that is a member of a collection.

### MANUAL membership badge

An item shows a **MANUAL** badge when its membership source is manual: it was added by hand in the UI, or it was adopted from a media-server collection whose contents the rule does not own.

A few things to know about MANUAL items:

- Rules never evict a manual member. A manual item stays in the collection even when it stops matching the rule criteria.
- **MANUAL does not mean protected.** When the `Media deleted after days` timer expires, the collection handler acts on the item exactly as it would for a rule-owned item. Manual membership only describes how the item entered the collection, not whether it is exempt from the configured action.
- To make an item rule-owned again, remove it from the collection and re-run the rule. If the item still matches, the next rule run re-adds it as a rule-owned member. Adding the item by hand keeps it MANUAL.
- In a custom collection that two or more custom rule groups share, an item that only an automatic rule group's rule put there, and that no custom group's rule matches, shows as MANUAL too, but it has no countdown and is not handled. An item a custom group already held as a manual member is still handled. See [Sharing a custom collection across rule groups](./Rules.mdx#sharing-a-custom-collection-across-rule-groups).

## Leftover folder cleanup

When Radarr or Sonarr deletes an item's files one at a time (rather than deleting the whole entity), the parent folder and its sidecars (subtitles, .nfo, artwork) are left on disk. The **Clean up leftover folders** option (BETA) makes Maintainerr remove that stranded folder after the \*arr action completes.

This is off by default and opt-in per collection. It only appears in the collection form when the selected action actually strands a folder.

### Which actions offer the cleanup

The rule comes from `leftoverCleanupScope` in `packages/contracts/src/collections/leftover-cleanup.ts`, which is the single definition shared between the UI and the server. Only per-file deletes strand a folder; whole-entity deletes (`DELETE /movie/{id}`, `DELETE /series/{id}`) remove the folder in the \*arr itself, so no cleanup is needed or offered for those.

| Rule type | Action                                                     | Cleanup offered?                                 |
| --------- | ---------------------------------------------------------- | ------------------------------------------------ |
| Movie     | Unmonitor and delete files                                 | yes - removes the movie folder                   |
| Show      | Unmonitor show + seasons, delete all episodes              | yes - removes the series folder                  |
| Show      | Unmonitor show, delete existing episodes                   | yes - removes the series folder                  |
| Season    | Unmonitor and delete season                                | yes - removes the season folder                  |
| Season    | Unmonitor and delete season + delete show if empty         | yes - removes the season folder                  |
| Season    | Unmonitor and delete existing episodes                     | yes - removes the season folder                  |
| Movie     | Delete                                                     | no - Radarr removes the folder itself            |
| Show      | Delete entire show                                         | no - Sonarr removes the folder itself            |
| Episode   | Unmonitor and delete episode                               | no - season folder is shared with other episodes |
| Any       | Unmonitor and keep files / Unmonitor season and keep files | no - no files are deleted                        |

### Mount requirement

:::warning
The cleanup **requires** the media library to be bind-mounted into the Maintainerr container at the **identical path** that the \*arr reports in its `/api/v3/rootfolder` response.

- The mount must be read-write.
- The configured `user:group` must be able to write to the mount.
- Mounting the same data at a different container path does not work: Maintainerr checks the paths the \*arr reports, and a different container path will not match.

When the paths do not match, Maintainerr logs:

```
None of the *arr root folders are visible to Maintainerr for 'Some Movie'; mount the library at the same path the *arr uses. Skipping.
```

`Some Movie` is the affected item's title.

If you see this message, check that the host path and the container path are both identical across your Radarr/Sonarr and Maintainerr service definitions.
:::

For a Compose example with the optional media-library bind mount, see the [Docker installation instructions](./Installation.mdx#install). The media-library `source` and `target` must use the same container path that Radarr or Sonarr reports for its root folder.

### Cleanup safety gates

Maintainerr applies several checks before removing a folder:

- The folder must be inside one of the \*arr's configured root folders.
- At least one of the files the \*arr just deleted must have lived inside the folder (prevents removing an unrelated same-named directory).
- The folder must not contain a media file or an unrecognized file type - only recognized sidecars (.srt, .nfo, .jpg, etc.) and OS junk files (.DS_Store, Thumbs.db) may remain. A dangling symlink is also treated as a leftover and removed; a live symlink or one whose status cannot be confirmed keeps the folder.
- The folder must not be at or above another tracked item's folder.
- The folder itself must not be a symlink.
- For a season, the folder must be strictly under the series folder; seasonFolder=off layouts are skipped.
- Cleanup bypasses the \*arr's Recycle Bin: sidecars it removes are deleted outright, not recycled.

These checks are fail-closed: when in doubt, Maintainerr leaves the folder in place.

### Deletes that go through the media server

Maintainerr deletes through the media server in two cases: when no \*arr is configured for the collection, and when an \*arr is configured but does not track the item. An item the \*arr does track is left to the \*arr, even when the \*arr holds no files for it. Maintainerr does not fall back to the media server then, even for files the \*arr has no record of, such as ones moved to a folder it does not manage. In both media server cases the leftover-folder cleanup does not run - every fence it needs (root folders, the paths just deleted, the other tracked items' folders) comes from the \*arr. When the option is enabled, Maintainerr logs a line saying the cleanup does not apply.

That is not a gap for Jellyfin and Emby, because they already remove the folder themselves. Deleting an item deletes its containing folder, recursively, sidecars and extras included - not just the media file. In a mixed-folder library (several movies sharing one folder) they delete only the file, which is also correct, because the folder still holds the other movies.

On Emby, Maintainerr reads the item before it deletes it, and never deletes a library as a member of a collection. If Emby does not answer that read, the item stays in the collection and the delete is tried again at the next run.

Plex is not covered: Maintainerr does not clean up after a Plex media-server delete, and makes no claim about what Plex leaves behind.

## Misc

- By clicking on the collection's name you can see all media currently added to the collection. On the top-right side there'll be a number indicating the number of days before removal.

- Maintainerr will never remove the collection from your media server if you enabled the `Custom collection` option.

- Collections with `Do nothing` are not shown on the [Calendar](./Calendar.md) page because they do not schedule a cleanup action.
