---
description: Every rule property for Plex, Jellyfin, Emby, Radarr, Sonarr, Sportarr, Seerr, Ombi, Tautulli, Tracearr and Streamystats, with its key and data type.
title: Rule Glossary
slug: /glossary
id: glossary
---

This glossary describes the available rules that can be used in Maintainerr.
Each rule contains the media type it applies to, the key and the data type of the returned value.

The key is used for identification in YAML rule files.

### Plex

#### Date added

:::info
The date when the Plex item was added to the server.

:::

- Key: Plex.addDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Viewed by (username)

:::info
List of Plex usernames who have viewed the Plex item.

:::

- Key: Plex.seenBy
- Availability: movies
- Type: text[]

#### Release date

:::info
The release date of the Plex item.

:::

- Key: Plex.releaseDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### User rating (scale 1-10)

:::info
The user rating of the Plex item on a scale of 1 to 10.

Only checks for the server owner's ratings.

:::

- Key: Plex.rating_user
- Availability: movies, shows, seasons, episodes
- Type: number

#### People involved

:::info
List of people involved in the Plex item. This includes actors, directors,..

:::

- Key: Plex.people
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Times viewed

:::info
The total number of completed viewing sessions across all Plex users. If the same user has watched the item multiple times, each session counts separately.

:::

- Key: Plex.viewCount
- Availability: movies
- Type: number

#### Present in amount of other collections

:::info
The number of collections the Plex item is present in. For seasons and episodes, this will **not** include the collections of the parent season and show.

:::

- Key: Plex.collections
- Availability: movies, shows, seasons, episodes
- Type: number

#### Last view date

:::info
The date when the Plex item was last viewed.

If the item has no recorded watch history, this value is simply missing.

If Plex watch history cannot be fetched at all, Maintainerr treats this value as unknown instead of assuming the item was never watched. In other words, a lookup failure is kept separate from a genuinely missing `lastViewedAt` value.

:::

- Key: Plex.lastViewedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Is Watched

:::info
Indicates whether the Plex item has been watched. For TV libraries, this property is only available when the rule targets episodes.

:::

- Key: Plex.isWatched
- Availability: movies, episodes
- Type: boolean

#### Media file resolution (4k, 1080,..)

:::info
The resolution of the media file associated with the Plex item. Possibilities include 4k, 1080, 720, 480, 360, 240.

:::

- Key: Plex.fileVideoResolution
- Availability: movies
- Type: text

#### Media file bitrate

:::info
The bitrate of the media file associated with the Plex item.

:::

- Key: Plex.fileBitrate
- Availability: movies
- Type: number

#### Media file codec

:::info
The codec of the media file associated with the Plex item.

:::

- Key: Plex.fileVideoCodec
- Availability: movies
- Type: text

#### List of genres (Action, Adventure,..)

:::info
List of genres associated with the Plex item.

:::

- Key: Plex.genre
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Users that watched every episode

:::info
List of users who have watched every available episode of the Plex item. This rule is only available for shows.

:::

- Key: Plex.sw_allEpisodesSeenBy
- Availability: shows, seasons
- Type: text[]

#### Users that watched every episode since added

:::info
List of users who watched every available episode strictly after the selected Plex show or season was added.

:::

- Key: Plex.sw_allEpisodesSeenBySinceAdded
- Availability: shows, seasons
- Type: text[]

#### Newest episode view date

:::info
The date when the newest episode of the Plex item was viewed. This rule is only available for shows.

:::

- Key: Plex.sw_lastWatched
- Availability: shows, seasons
- Type: date

#### Amount of available episodes

:::info
The total number of episodes available for the Plex item. This rule is only available for shows.

:::

- Key: Plex.sw_episodes
- Availability: shows, seasons
- Type: number

#### Amount of watched episodes

:::info
The number of episodes that have been watched for the Plex item. This rule is only available for shows and seasons.

:::

:::note
If an episode was marked as watched manually or via a separate tool, it will not be counted by this rule. Maintainerr can only track watch events through Plex sessions. Use "Amount of episodes marked as watched" for a show/season count that includes Plex's watched state, or "Is Watched" for movie/episode watched state.

:::

- Key: Plex.sw_viewedEpisodes
- Availability: shows, seasons
- Type: number

#### Amount of episodes marked as watched

:::info
The number of episodes Plex currently considers watched for the item. This includes episodes marked as watched manually, even when they have no Plex play history. This rule is only available for shows and seasons.

:::

- Key: Plex.sw_markedWatchedEpisodes
- Availability: shows, seasons
- Type: number

#### Last episode added at

:::info
The date when the last episode was added to the Plex item. This is not for the most recently aired episode of the show. Just the last episode that was added to Plex. This rule is only available for shows.

:::

- Key: Plex.sw_lastEpisodeAddedAt
- Availability: shows, seasons
- Type: date

#### Last episode aired at

:::info
The date when the newest episode added to Plex was originally aired. This is not for the most recently aired episode of the show. Just the last episode that was added to Plex. This rule is only available for shows.

:::

- Key: Plex.sw_lastEpisodeAiredAt
- Availability: shows, seasons
- Type: date

#### Last episode aired at (season)

:::info
The air date of the last episode in the season. Only available at the episode level.

:::

- Key: Plex.sw_seasonLastEpisodeAiredAt
- Availability: episodes
- Type: date

#### Total views

:::info
The total number of views for the Plex item. This rule is only available for shows.

:::

- Key: Plex.sw_amountOfViews
- Availability: shows, seasons, episodes
- Type: number

#### Users that watched at least one episode

:::info
List of users who have watched at least one episode of the Plex item. This rule is only available for shows.

:::

- Key: Plex.sw_watchers
- Availability: shows, seasons, episodes
- Type: text[]

#### Users that watched at least one episode since added

:::info
List of users who watched at least one available episode strictly after the selected Plex show or season was added.

:::

- Key: Plex.sw_watchersSinceAdded
- Availability: shows, seasons
- Type: text[]

#### Collections media is present in (titles)

:::info
List of collections that the Plex item is present in. For seasons and episodes, this will **not** include the collections of the parent season and show.

:::

:::note
Returned collection titles are trimmed. De-duplication is limited and varies by variant:

- `Collections media is present in (titles)` and `Collections media is present in (titles) (incl. parents)` do **not** de-duplicate, so a collection present at more than one level is returned once per level.
- `Collections media is present in (titles) (incl. smart collections)` and `Collections media is present in (titles) (incl. parents and smart collections)` de-duplicate titles that are identical **before** trimming, then trim. Titles that differ only by surrounding whitespace or only by capitalization remain separate entries.

As a result, the same collection can appear more than once in these lists, which matters when using `COUNT_*` comparators. Managed and manual collection exclusions are still matched case-insensitively, so a rule will not match an item only because of the collection it maintains.

:::

- Key: Plex.collection_names
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Present in amount of playlists

:::info
The number of playlists the Plex item is present in. Only the Plex server owner's video playlists count. If the playlists cannot be read, the item is skipped for that run instead of counting as in none.

:::

- Key: Plex.playlists
- Availability: movies, shows, seasons, episodes
- Type: number

#### Playlists media is present in (titles)

:::info
List of playlists that the Plex item is present in. Only the Plex server owner's video playlists count. If the playlists cannot be read, the item is skipped for that run instead of reading as an empty list.

:::

- Key: Plex.playlist_names
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Critics rating (scale 1-10)

:::info
The critics rating of the Plex item on a scale of 1 to 10. This will mostly include the rotten tomatoes critics rating.

:::

- Key: Plex.rating_critics
- Availability: movies, shows, seasons, episodes
- Type: number

#### Audience rating (scale 1-10)

:::info
The audience rating of the Plex item on a scale of 1 to 10. This will include the rotten tomatoes audience rating, or the imdb, tvdb, tmdb,.. rating. Depends on your server configuration.

:::

- Key: Plex.rating_audience
- Availability: movies, shows, seasons, episodes
- Type: number

#### Labels

:::info
List of labels associated with the Plex item.

:::

- Key: Plex.labels
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Watchlisted by (username)

:::info
List of Plex users that have the item in their watchlist. Maintainerr scans all users returned by the Plex server account list for this lookup, not only the current user, and there is no per-user exclude option. Private watchlists can produce expected warnings because they are not visible to Maintainerr. This rule depends on Plex cloud services such as `plex.tv` and `community.plex.tv`, is experimental, and might be more fragile than purely local metadata rules. Plex only.

:::

- Key: Plex.watchlist_isListedByUsers
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Is Watchlisted

:::info
Indicates whether the item is on any Plex user's watchlist. Maintainerr checks all users returned by the Plex server account list for this lookup, not only the current user, and there is no per-user exclude option. Private watchlists can produce expected warnings because they are not visible to Maintainerr. This rule depends on Plex cloud services such as `plex.tv` and `community.plex.tv`, not only the local Plex server. Plex only.

:::

- Key: Plex.watchlist_isWatchlisted
- Availability: movies, shows, seasons, episodes
- Type: boolean

#### Present in amount of other collections (incl. parents)

:::info
The number of collections the Plex item is present in. This will also include collections the parent season and/or show is present in.

:::

- Key: Plex.sw_collections_including_parent
- Availability: seasons, episodes
- Type: number

#### Collections media is present in (titles) (incl. parents)

:::info
List of collections that the Plex item is present in. This will also include collections the parent season and/or show is present in.

:::

- Key: Plex.sw_collection_names_including_parent
- Availability: seasons, episodes
- Type: text[]

#### IMDb rating (scale 1-10)

:::info
The IMDb rating of the Plex item on a scale of 1 to 10. You can override this with a rating from a different source by using [Kometa](https://kometa.wiki/en/latest/kometa/guides/ratings/). Plex only.

:::

- Key: Plex.rating_imdb
- Availability: movies, shows, episodes
- Type: number

#### IMDb rating (show) (scale 1-10)

:::info
The IMDb rating of the parent show on a scale of 1 to 10. Useful when evaluating seasons or episodes. Plex only.

:::

- Key: Plex.rating_imdbShow
- Availability: seasons, episodes
- Type: number

#### RottenTomatoes critic rating (scale 1-10)

:::info
The Rotten Tomatoes critic rating of the Plex item on a scale of 1 to 10. You can override this with a rating from a different source by using [Kometa](https://kometa.wiki/en/latest/kometa/guides/ratings/).

:::

- Key: Plex.rating_rottenTomatoesCritic
- Availability: movies, shows, episodes
- Type: number

#### RottenTomatoes critic rating (show) (scale 1-10)

:::info
The Rotten Tomatoes critic rating of the parent show on a scale of 1 to 10. Useful when evaluating seasons or episodes.

:::

- Key: Plex.rating_rottenTomatoesCriticShow
- Availability: seasons, episodes
- Type: number

#### RottenTomatoes audience rating (scale 1-10)

:::info
The Rotten Tomatoes audience rating of the Plex item on a scale of 1 to 10. You can override this with a rating from a different source by using [Kometa](https://kometa.wiki/en/latest/kometa/guides/ratings/).

:::

- Key: Plex.rating_rottenTomatoesAudience
- Availability: movies, shows, episodes
- Type: number

#### RottenTomatoes audience rating (show) (scale 1-10)

:::info
The Rotten Tomatoes audience rating of the parent show on a scale of 1 to 10. Useful when evaluating seasons or episodes.

:::

- Key: Plex.rating_rottenTomatoesAudienceShow
- Availability: seasons, episodes
- Type: number

#### The Movie Database rating (scale 1-10)

:::info
The Movie Database rating of the Plex item on a scale of 1 to 10. You can override this with a rating from a different source by using [Kometa](https://kometa.wiki/en/latest/kometa/guides/ratings/).

:::

- Key: Plex.rating_tmdb
- Availability: movies, shows, episodes
- Type: number

#### The Movie Database rating (show) (scale 1-10)

:::info
The Movie Database rating of the parent show on a scale of 1 to 10. Useful when evaluating seasons or episodes.

:::

- Key: Plex.rating_tmdbShow
- Availability: seasons, episodes
- Type: number

#### Present in amount of other collections (incl. smart collections)

:::info
The number of collections the Plex item is present in, including Plex smart collections. Plex only.

:::

- Key: Plex.collectionsIncludingSmart
- Availability: movies, shows, seasons, episodes
- Type: number

#### Present in amount of other collections (incl. parents and smart collections)

:::info
The number of collections the Plex item is present in, including parent collections and smart collections. Plex only.

:::

- Key: Plex.sw_collections_including_parent_and_smart
- Availability: seasons, episodes
- Type: number

#### Collections media is present in (titles) (incl. parents and smart collections)

:::info
List of collection titles the Plex item is present in, including parent collections and smart collections. Plex only.

:::

- Key: Plex.sw_collection_names_including_parent_and_smart
- Availability: seasons, episodes
- Type: text[]

#### Collections media is present in (titles) (incl. smart collections)

:::info
List of collection titles the Plex item is present in, including smart collections. Plex only.

:::

- Key: Plex.collection_names_including_smart
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Newest view date across collection

:::info
The newest `lastViewedAt` value across all movies that share a Plex collection with the current movie. This is useful when you want one recently watched movie to protect the rest of a collection.

:::

- Key: Plex.collection_siblings_lastViewedAt
- Availability: movies
- Type: date

#### Studios

:::info
List of studio names associated with the Plex item.

:::

- Key: Plex.studios
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Last play date (including unfinished)

:::info
The date when the Plex item was last played, including a play that was stopped before the end.

Plex moves an item's own last-viewed date on any playback and only writes a history row once a view completes, so on Plex this reports the same date as `Plex.lastViewedAt`. It reads that field directly instead of the watch history, so it still answers when a history lookup fails. The property exists so the same rule keeps working on a media server where playing and viewing are two different dates.

:::

- Key: Plex.lastPlayedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Newest episode view date in this or an earlier season

:::info
The newest view date across this season and every season before it. A rule on season 3 answers with the last time anyone watched anything in seasons 1, 2, or 3. Use it to keep a later season while someone is still working their way towards it.

Only offered for season rules. Specials are kept separate: a specials season counts only views of its own episodes, and a numbered season never counts views of specials.

Plex keeps history rows for episodes that have since left the library, so those views still count.

If a history row comes back without the season it belongs to, the value is treated as unknown for that run instead of reporting a date that leaves views out.

:::

- Key: Plex.sw_lastViewedAtThroughSeason
- Availability: seasons
- Type: date

#### Franchise name

:::info
The name of the film series the movie belongs to, read from TMDB. TMDB calls a film series a collection, which is not the same thing as a Maintainerr or media server collection. Radarr is not needed.

The value is empty when the movie is in no franchise, so `exists` matches movies that are part of one. If the TMDB lookup fails, the value is treated as unknown for that run.

:::

- Key: Plex.franchise_name
- Availability: movies
- Type: text

#### Next franchise release date

:::info
The earliest future release date among the other movies in the same franchise, read from TMDB. A movie TMDB lists without a release date does not count, because announced movies can sit undated for years.

The value is empty when the movie is in no franchise or nothing in it has a future release date, so `exists` matches movies whose franchise has an upcoming release. If the TMDB lookup fails, the value is treated as unknown for that run.

:::

- Key: Plex.franchise_nextReleaseDate
- Availability: movies
- Type: date

---

### Jellyfin

:::note
Jellyfin shares many rule properties with Plex, and Emby mirrors Jellyfin's rule-property set. When switching between Plex, Jellyfin, and Emby, compatible rules are automatically migrated. Jellyfin and Emby do not support native watchlists or smart collections.

If Streamystats is configured on a Jellyfin server, Maintainerr also exposes separate Jellyfin-only Streamystats watchlist rules.

:::

#### Date added

:::info
The date when the Jellyfin item was added to the server.

:::

- Key: Jellyfin.addDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Viewed by (username)

:::info
List of Jellyfin usernames who have viewed the item.

:::

- Key: Jellyfin.seenBy
- Availability: movies
- Type: text[]

#### Release date

:::info
The release date of the Jellyfin item.

:::

- Key: Jellyfin.releaseDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### User rating (scale 1-10)

:::info
The user rating of the Jellyfin item on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_user
- Availability: movies, shows, seasons, episodes
- Type: number

#### People involved

:::info
List of people involved in the Jellyfin item. This includes actors, directors,..

:::

- Key: Jellyfin.people
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Times viewed

:::info
The number of users who have **completed** watching the item. In Jellyfin, this corresponds to the number of users who have `Played=true` for the item.

:::

- Key: Jellyfin.viewCount
- Availability: movies
- Type: number

#### Total play attempts (including unfinished)

:::info
The total number of play attempts for the item, including plays that were abandoned before completion. See [playCount vs viewCount](#jellyfin-playcount-vs-viewcount) for details.

:::

- Key: Jellyfin.playCount
- Availability: movies
- Type: number

#### Total play attempts - shows (including unfinished)

:::info
The total number of play attempts for the episode, including plays that were abandoned before completion.

:::

- Key: Jellyfin.sw_playCount
- Availability: episodes
- Type: number

#### Present in amount of other collections

:::info
The number of collections the Jellyfin item is present in. For seasons and episodes, this will **not** include the collections of the parent season and show.

:::

- Key: Jellyfin.collections
- Availability: movies, shows, seasons, episodes
- Type: number

#### Last view date

:::info
The date when the Jellyfin item was last viewed.

If the item has no recorded watch history, this value is simply missing.

If Jellyfin watch history cannot be fetched at all, Maintainerr treats this value as unknown instead of assuming the item was never watched. In other words, a lookup failure is kept separate from a genuinely missing `lastViewedAt` value.

:::

- Key: Jellyfin.lastViewedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Is Watched

:::info
Indicates whether the Jellyfin item has been watched. For TV libraries, this property is only available when the rule targets episodes.

:::

- Key: Jellyfin.isWatched
- Availability: movies, episodes
- Type: boolean

#### Media file resolution (4k, 1080,..)

:::info
The resolution of the media file associated with the Jellyfin item.

:::

- Key: Jellyfin.fileVideoResolution
- Availability: movies
- Type: text

#### Media file bitrate

:::info
The bitrate of the media file associated with the Jellyfin item.

:::

- Key: Jellyfin.fileBitrate
- Availability: movies
- Type: number

#### Media file codec

:::info
The codec of the media file associated with the Jellyfin item.

:::

- Key: Jellyfin.fileVideoCodec
- Availability: movies
- Type: text

#### List of genres (Action, Adventure,..)

:::info
List of genres associated with the Jellyfin item.

:::

- Key: Jellyfin.genre
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Users that watched every episode

:::info
List of users who have watched every available episode of the Jellyfin item.

:::

- Key: Jellyfin.sw_allEpisodesSeenBy
- Availability: shows, seasons
- Type: text[]

#### Users that watched every episode since added

:::info
List of users who watched every available episode strictly after the selected Jellyfin show or season was added.

:::

- Key: Jellyfin.sw_allEpisodesSeenBySinceAdded
- Availability: shows, seasons
- Type: text[]

#### Newest episode view date

:::info
The date when the newest episode of the Jellyfin item was viewed.

:::

- Key: Jellyfin.sw_lastWatched
- Availability: shows, seasons
- Type: date

#### Amount of available episodes

:::info
The total number of episodes available for the Jellyfin item.

:::

- Key: Jellyfin.sw_episodes
- Availability: shows, seasons
- Type: number

#### Amount of watched episodes

:::info
The number of episodes that have been watched for the Jellyfin item.

:::

:::note
On Jellyfin, and on Emby which mirrors Jellyfin's rule-property set, this rule already uses watched state and includes manual watched marks, so there is no separate `Jellyfin.sw_markedWatchedEpisodes` rule.

:::

- Key: Jellyfin.sw_viewedEpisodes
- Availability: shows, seasons
- Type: number

#### Last episode added at

:::info
The date when the last episode was added to the Jellyfin item.

:::

- Key: Jellyfin.sw_lastEpisodeAddedAt
- Availability: shows, seasons
- Type: date

#### Last episode aired at

:::info
The original air date of the last episode added to Jellyfin. Also available on Emby, where it is the latest original air date among the show's or season's episodes, and a season or episode list that cannot be read leaves the value unknown for that run.

:::

- Key: Jellyfin.sw_lastEpisodeAiredAt
- Availability: shows, seasons
- Type: date

#### Last episode aired at (season)

:::info
The air date of the last episode in the season. Only available at the episode level. Also available on Emby, where an episode list that cannot be read leaves the value unknown for that run.

:::

- Key: Jellyfin.sw_seasonLastEpisodeAiredAt
- Availability: episodes
- Type: date

#### Total views

:::info
The total number of views for the Jellyfin item. This rule is only available for shows.

:::

- Key: Jellyfin.sw_amountOfViews
- Availability: shows, seasons, episodes
- Type: number

#### Users that watched at least one episode

:::info
List of users who have watched at least one episode of the Jellyfin item. This rule is only available for shows.

:::

- Key: Jellyfin.sw_watchers
- Availability: shows, seasons, episodes
- Type: text[]

#### Users that watched at least one episode since added

:::info
List of users who watched at least one available episode strictly after the selected Jellyfin show or season was added.

:::

- Key: Jellyfin.sw_watchersSinceAdded
- Availability: shows, seasons
- Type: text[]

#### Collections media is present in (titles)

:::info
List of collections that the Jellyfin item is present in. For seasons and episodes, this will **not** include the collections of the parent season and show.

:::

:::note
Returned collection titles are trimmed. The `incl. parents` variant additionally de-duplicates on the trimmed title, so identical titles (including ones differing only by surrounding whitespace) collapse, while titles that differ only by capitalization remain separate. Managed and manual collection exclusions are still matched case-insensitively, so a rule will not match an item only because of the collection it maintains. Emby follows the same behavior.

:::

- Key: Jellyfin.collection_names
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Present in amount of playlists

:::info
The number of playlists the Jellyfin item is present in, counting every user's playlists. If Jellyfin answers `403` when a user's playlist items are read, that playlist adds nothing for that user. If the playlists cannot be read, the item is skipped for that run instead of counting as in none.

:::

- Key: Jellyfin.playlists
- Availability: movies, shows, seasons, episodes
- Type: number

#### Playlists media is present in (titles)

:::info
List of playlists that the Jellyfin item is present in, from every user's playlists. If Jellyfin answers `403` when a user's playlist items are read, that playlist adds nothing for that user. If the playlists cannot be read, the item is skipped for that run instead of reading as an empty list.

:::

- Key: Jellyfin.playlist_names
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Critics rating (scale 1-10)

:::info
The critics rating of the Jellyfin item on a scale of 1 to 10. Typically sourced from the Rotten Tomatoes Tomatometer via the OMDb provider.

:::

- Key: Jellyfin.rating_critics
- Availability: movies, shows, seasons, episodes
- Type: number

#### Audience rating (scale 1-10)

:::info
The audience rating of the Jellyfin item on a scale of 1 to 10. Typically sourced from TMDb's CommunityRating.

:::

- Key: Jellyfin.rating_audience
- Availability: movies, shows, seasons, episodes
- Type: number

#### Tags

:::info
List of tags associated with the Jellyfin item. Equivalent to Plex's Labels.

:::

- Key: Jellyfin.labels
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Present in amount of other collections (incl. parents)

:::info
The number of collections the Jellyfin item is present in, including parent collections.

:::

- Key: Jellyfin.sw_collections_including_parent
- Availability: seasons, episodes
- Type: number

#### Collections media is present in (titles) (incl. parents)

:::info
List of collection titles the Jellyfin item is present in, including parent collections.

:::

- Key: Jellyfin.sw_collection_names_including_parent
- Availability: seasons, episodes
- Type: text[]

#### Newest view date across collection

:::info
The newest `lastViewedAt` value across all movies that share a Jellyfin collection with the current movie. This is useful when you want one recently watched movie to protect the rest of a collection.

:::

- Key: Jellyfin.collection_siblings_lastViewedAt
- Availability: movies
- Type: date

#### RottenTomatoes critic rating (scale 1-10)

:::info
The Rotten Tomatoes critic rating on a scale of 1 to 10. Sourced from Jellyfin's CriticRating (typically from the OMDb provider).

:::

- Key: Jellyfin.rating_rottenTomatoesCritic
- Availability: movies, shows, episodes
- Type: number

#### RottenTomatoes audience rating (scale 1-10)

:::info
The Rotten Tomatoes audience rating on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_rottenTomatoesAudience
- Availability: movies, shows, episodes
- Type: number

#### The Movie Database rating (scale 1-10)

:::info
The Movie Database (TMDb) rating on a scale of 1 to 10. Sourced from Jellyfin's CommunityRating.

:::

- Key: Jellyfin.rating_tmdb
- Availability: movies, shows, episodes
- Type: number

#### IMDb rating (scale 1-10)

:::info
The IMDb rating on a scale of 1 to 10, when that metadata is available from your Jellyfin providers.

:::

- Key: Jellyfin.rating_imdb
- Availability: movies, shows, episodes
- Type: number

#### IMDb rating (show) (scale 1-10)

:::info
The IMDb rating of the parent show on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_imdbShow
- Availability: seasons, episodes
- Type: number

#### RottenTomatoes critic rating (show) (scale 1-10)

:::info
The Rotten Tomatoes critic rating of the parent show on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_rottenTomatoesCriticShow
- Availability: seasons, episodes
- Type: number

#### RottenTomatoes audience rating (show) (scale 1-10)

:::info
The Rotten Tomatoes audience rating of the parent show on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_rottenTomatoesAudienceShow
- Availability: seasons, episodes
- Type: number

#### The Movie Database rating (show) (scale 1-10)

:::info
The Movie Database rating of the parent show on a scale of 1 to 10.

:::

- Key: Jellyfin.rating_tmdbShow
- Availability: seasons, episodes
- Type: number

#### Favorited by (username)

:::info
List of Jellyfin usernames who have marked the item as a favorite. Jellyfin only.

:::

- Key: Jellyfin.favoritedBy
- Availability: movies
- Type: text[]

#### Favorited by (username) - shows

:::info
List of Jellyfin usernames who have marked the current item (show, season, or episode) as a favorite. Does not check parent items. Jellyfin only.

:::

- Key: Jellyfin.sw_favoritedBy
- Availability: shows, seasons, episodes
- Type: text[]

#### Favorited by (username) (incl. parents) - shows

:::info
List of Jellyfin usernames who have marked the current item or its parent items (show, season, or episode) as a favorite. Jellyfin only.

:::

- Key: Jellyfin.sw_favoritedBy_including_parent
- Availability: seasons, episodes
- Type: text[]

#### Jellyfin: playCount vs viewCount

:::tip Understanding playCount vs viewCount

| Property    | What it counts                                |
| ----------- | --------------------------------------------- |
| `viewCount` | Users who **completed** watching              |
| `playCount` | Total **play attempts** (including abandoned) |

**Example:** A movie has `PlayCount=2, Played=false` in Jellyfin:

- `playCount = 2`
- `viewCount = 0`

**Useful Rule - Movies started but never finished:**

```text
playCount >= 1 AND viewCount = 0
```

:::

#### Studios

:::info
List of studio names associated with the Jellyfin item. Also available on Emby.

:::

- Key: Jellyfin.studios
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Last play date (including unfinished)

:::info
The newest date any user played the item, including a play that was stopped before the end. Unlike `Jellyfin.lastViewedAt`, it is not limited to views that count as watched. Also available on Emby.

Shows and seasons hold no play date of their own, so for those Maintainerr takes the newest play date of their episodes.

If the play date cannot be read for every user, the value is treated as unknown instead of falling back to an older date. That keeps an item that was just started from being handled as if nobody had touched it in months.

:::

- Key: Jellyfin.lastPlayedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Newest episode view date in this or an earlier season

:::info
The newest view date across this season and every season before it. A rule on season 3 answers with the last time anyone watched anything in seasons 1, 2, or 3. Use it to keep a later season while someone is still working their way towards it. Also available on Emby.

Only offered for season rules. Specials are kept separate: a specials season counts only views of its own episodes, and a numbered season never counts views of specials.

Jellyfin and Emby read the episodes the show holds at the time of the run, so a view of an episode that has since left the library no longer counts. Plex answers from its own history, where those views still count.

A season filed without a number, such as `Season Unknown`, has no place in the order of seasons, so the value is treated as unknown.

:::

- Key: Jellyfin.sw_lastViewedAtThroughSeason
- Availability: seasons
- Type: date

#### Franchise name

:::info
The name of the film series the movie belongs to, read from TMDB. TMDB calls a film series a collection, which is not the same thing as a Maintainerr or media server collection. Radarr is not needed. Also available on Emby.

The value is empty when the movie is in no franchise, so `exists` matches movies that are part of one. If the TMDB lookup fails, the value is treated as unknown for that run.

:::

- Key: Jellyfin.franchise_name
- Availability: movies
- Type: text

#### Next franchise release date

:::info
The earliest future release date among the other movies in the same franchise, read from TMDB. A movie TMDB lists without a release date does not count, because announced movies can sit undated for years. Also available on Emby.

The value is empty when the movie is in no franchise or nothing in it has a future release date, so `exists` matches movies whose franchise has an upcoming release. If the TMDB lookup fails, the value is treated as unknown for that run.

:::

- Key: Jellyfin.franchise_nextReleaseDate
- Availability: movies
- Type: date

---

### Radarr

#### Date added

:::info
The date when the Radarr item was added.

:::

- Key: Radarr.addDate
- Availability: movies
- Type: date

#### Tags

:::info
List of tags associated with the Radarr item.

:::

- Key: Radarr.tags
- Availability: movies
- Type: text[]

#### Quality profile

:::info
The quality profile of the Radarr item.

:::

- Key: Radarr.profile
- Availability: movies
- Type: text

#### Release date

:::info
The release date of the Radarr item.

:::

- Key: Radarr.releaseDate
- Availability: movies
- Type: date

#### Is monitored

:::info
Indicates whether the Radarr item is monitored.

:::

- Key: Radarr.monitored
- Availability: movies
- Type: boolean

#### Movie title

:::info
The title of the Radarr movie. Matching is case-insensitive.

:::

- Key: Radarr.movieTitle
- Availability: movies
- Type: text

#### Movie ID

:::info
The unique Radarr ID of the movie. This is a rename-proof handle for scoping.

:::

- Key: Radarr.movieId
- Availability: movies
- Type: number

#### In cinemas date

:::info
The date when the Radarr item was released in cinemas.

:::

- Key: Radarr.inCinemas
- Availability: movies
- Type: date

#### File - size in MB

:::info
The size of the file associated with the Radarr item in megabytes.

:::

- Key: Radarr.fileSize
- Availability: movies
- Type: number

#### File - audio channels

:::info
The number of audio channels of the file associated with the Radarr item.

:::

- Key: Radarr.fileAudioChannels
- Availability: movies
- Type: number

#### File - audio languages

:::info
The audio languages present in the file associated with the Radarr item.

:::

- Key: Radarr.fileAudioLanguages
- Availability: movies
- Type: text

#### File - quality (2160, 1080,..)

:::info
The quality resolution of the file associated with the Radarr item.

:::

- Key: Radarr.fileQuality
- Availability: movies
- Type: number

#### File - quality name

:::info
The quality profile name of the file associated with the Radarr item (e.g. "Bluray-1080p").

:::

- Key: Radarr.fileQualityName
- Availability: movies
- Type: text

#### File - quality cutoff met

:::info
Indicates whether the file quality meets the cutoff defined in the quality profile.

:::

- Key: Radarr.fileQualityCutoffMet
- Availability: movies
- Type: boolean

#### File - download date

:::info
The date when the file associated with the Radarr item was downloaded.

:::

- Key: Radarr.fileDate
- Availability: movies
- Type: date

#### File - runtime in minutes

:::info
The runtime of the file associated with the Radarr item in minutes.

:::

- Key: Radarr.runTime
- Availability: movies
- Type: number

#### File - file path

:::info
The path of the file associated with the Radarr item. When using Docker, this will be the path inside the container.

:::

- Key: Radarr.filePath
- Availability: movies
- Type: text

#### Original language

:::info
The original language of the Radarr item.

:::

- Key: Radarr.originalLanguage
- Availability: movies
- Type: text

#### Rotten Tomatoes rating (scale 0-100)

:::info
The Rotten Tomatoes rating of the Radarr item on a scale of 0 to 100.

:::

- Key: Radarr.rottenTomatoesRating
- Availability: movies
- Type: number

#### Rotten Tomatoes rating vote count

:::info
The number of votes for the Rotten Tomatoes rating.

:::

- Key: Radarr.rottenTomatoesRatingVotes
- Availability: movies
- Type: number

#### Trakt rating (scale 0-10)

:::info
The Trakt rating of the Radarr item on a scale of 0 to 10.

:::

- Key: Radarr.traktRating
- Availability: movies
- Type: number

#### Trakt rating vote count

:::info
The number of votes for the Trakt rating.

:::

- Key: Radarr.traktRatingVotes
- Availability: movies
- Type: number

#### IMDb rating (scale 0-10)

:::info
The IMDb rating of the Radarr item on a scale of 0 to 10.

:::

- Key: Radarr.imdbRating
- Availability: movies
- Type: number

#### IMDb rating vote count

:::info
The number of votes for the IMDb rating.

:::

- Key: Radarr.imdbRatingVotes
- Availability: movies
- Type: number

#### Remaining disk space (GB)

:::info
The remaining disk space on the selected Radarr root folder in gigabytes. When you use this rule in the UI, Maintainerr lets you choose which Radarr path to check.

:::

- Key: Radarr.diskspace_remaining_gb
- Availability: movies
- Type: number

#### Total disk space (GB)

:::info
The total disk space on the selected Radarr root folder in gigabytes. When you use this rule in the UI, Maintainerr lets you choose which Radarr path to check.

:::

- Key: Radarr.diskspace_total_gb
- Availability: movies
- Type: number

#### Remaining disk space (%)

:::info
The free space on the selected Radarr disk as a percentage of its total size, rounded to one decimal place. When you use this rule in the UI, Maintainerr lets you choose which Radarr path to check. Like `Total disk space`, it only works for paths where Radarr reports a total size.

:::

- Key: Radarr.diskspace_remaining_percent
- Availability: movies
- Type: number

---

### Sonarr

:::info
If a show is not tracked in Sonarr, Maintainerr can still fall back to your configured metadata provider(s) for `Sonarr.ended` and the show-level values of `Sonarr.firstAirDate` and `Sonarr.seasons`.

Source-dependent values such as `Sonarr.status`, `Sonarr.originalLanguage`, and `Sonarr.rating`, along with Sonarr-only state like monitoring, tags, paths, and disk usage, remain unavailable until the series is tracked in Sonarr.

:::

#### Date added

:::info
The date when the Sonarr item was added.

:::

- Key: Sonarr.addDate
- Availability: shows
- Type: date

#### Files - Disk size in MB

:::info
The disk size of the entire show, season or episode in megabytes.

:::

- Key: Sonarr.diskSizeEntireShow
- Availability: shows, seasons, episodes
- Type: number

#### Tags (show)

:::info
List of tags associated with the Sonarr item.

:::

- Key: Sonarr.tags
- Availability: shows, seasons, episodes
- Type: text[]

#### Quality profile name

:::info
The name of the quality profile assigned to the Sonarr item.

:::

- Key: Sonarr.qualityProfileName
- Availability: shows, seasons, episodes
- Type: text

#### Quality profile ID

:::info
The quality profile ID of the Sonarr item.

:::

- Key: Sonarr.qualityProfileId
- Availability: shows, seasons, episodes
- Type: number

#### First air date

:::info
The first air date of the Sonarr item.

:::

- Key: Sonarr.firstAirDate
- Availability: shows, seasons, episodes
- Type: date

#### Number of seasons / episodes (also unavailable)

:::info
For a show, the number of seasons. For a season, the number of episodes in that season, including episodes that are not downloaded.

:::

- Key: Sonarr.seasons
- Availability: shows, seasons
- Type: number

#### Status (continuing, ended)

:::info
The status of the Sonarr item.

:::

- Key: Sonarr.status
- Availability: shows, seasons
- Type: text

#### Show ended

:::info
Indicates whether the Sonarr show has ended.

:::

- Key: Sonarr.ended
- Availability: shows, seasons
- Type: boolean

#### Is monitored

:::info
Indicates whether the Sonarr item is monitored.

:::

- Key: Sonarr.monitored
- Availability: shows, seasons, episodes
- Type: boolean

#### Has unaired episodes

:::info
Indicates whether the Sonarr show/season has unaired episodes.

:::

- Key: Sonarr.unaired_episodes
- Availability: shows, seasons
- Type: boolean

#### Number of monitored seasons / episodes

:::info
For a show, the number of monitored seasons. For a season, the number of monitored episodes in that season.

:::

- Key: Sonarr.seasons_monitored
- Availability: shows, seasons
- Type: number

#### Season has unaired episodes

:::info
Indicates whether the Sonarr season has unaired episodes.

:::

- Key: Sonarr.unaired_episodes_season
- Availability: episodes
- Type: boolean

#### Is (part of) latest aired/airing season

:::info
Indicates whether the Sonarr item is part of the latest aired or airing season.

:::

- Key: Sonarr.part_of_latest_season
- Availability: seasons, episodes
- Type: boolean

#### Base file path (show)

:::info
The base path on disk of the file associated with the Sonarr item. When using Docker, this will be the path inside the container.

:::

- Key: Sonarr.filePath
- Availability: shows, seasons, episodes
- Type: text

#### Original language

:::info
The original language of the Sonarr item.

:::

- Key: Sonarr.originalLanguage
- Availability: shows, seasons, episodes
- Type: text

#### Has season finale episode

:::info
Indicates whether an episode with the season finale label is available on disk.

:::

- Key: Sonarr.seasonFinale
- Availability: seasons
- Type: boolean

#### Has series finale episode

:::info
Indicates whether an episode with the series finale label is available on disk.

:::

- Key: Sonarr.seriesFinale
- Availability: shows, seasons
- Type: boolean

#### Season number

:::info
The season number of the Sonarr item.

:::

- Key: Sonarr.seasonNumber
- Availability: seasons, episodes
- Type: number

#### Show rating (IMDb) (scale 0-10)

:::info
The IMDb rating of the Sonarr item.

:::

- Key: Sonarr.rating
- Availability: shows, seasons, episodes
- Type: number

#### Show rating (IMDb) vote count

:::info
The IMDb vote count of the Sonarr item.

:::

- Key: Sonarr.ratingVotes
- Availability: shows, seasons, episodes
- Type: number

#### Episode file path

:::info
The file path of the episode on disk. When using Docker, this will be the path inside the container.

:::

- Key: Sonarr.episodeFilePath
- Availability: episodes
- Type: text

#### Episode number

:::info
The episode number within its season.

:::

- Key: Sonarr.episodeNumber
- Availability: episodes
- Type: number

#### Episode file quality cutoff met

:::info
Indicates whether the episode file quality meets the cutoff defined in the quality profile.

:::

- Key: Sonarr.fileQualityCutoffMet
- Availability: episodes
- Type: boolean

#### Episode file quality

:::info
The quality profile name of the episode file (e.g. "HDTV-720p").

:::

- Key: Sonarr.fileQualityName
- Availability: episodes
- Type: text

#### Episode file audio languages

:::info
The audio languages present in the episode file.

:::

- Key: Sonarr.fileAudioLanguages
- Availability: episodes
- Type: text

#### Series type

:::info
The series type as configured in Sonarr (e.g. "standard", "anime", "daily").

:::

- Key: Sonarr.seriesType
- Availability: shows, seasons, episodes
- Type: text

#### Episode position by air date (1 = latest)

:::info
Rank of an episode within its show by air date, newest = 1. Only episodes currently on disk in Sonarr (`hasFile === true`) are
ranked.

:::

- Key: Sonarr.episodeFileRank
- Availability: episodes
- Type: number

#### Series title

:::info
The Sonarr series title. Matching is case-insensitive.

:::

- Key: Sonarr.seriesTitle
- Availability: shows, seasons, episodes
- Type: text

#### Series ID

:::info
The Sonarr series ID, a stable scope handle for destructive rules.

:::

- Key: Sonarr.seriesId
- Availability: shows, seasons, episodes
- Type: number

#### Season position by air date (1 = latest)

:::info
Rank of a season within its show by the air date of its newest downloaded episode, newest = 1. Seasons without downloaded episodes
and specials do not receive a rank.

:::

- Key: Sonarr.seasonFileRank
- Availability: seasons
- Type: number

#### Remaining disk space (GB)

:::info
The remaining disk space on the selected Sonarr root folder in gigabytes. When you use this rule in the UI, Maintainerr lets you choose which Sonarr path to check.

:::

- Key: Sonarr.diskspace_remaining_gb
- Availability: shows, seasons, episodes
- Type: number

#### Total disk space (GB)

:::info
The total disk space on the selected Sonarr root folder in gigabytes. When you use this rule in the UI, Maintainerr lets you choose which Sonarr path to check.

:::

- Key: Sonarr.diskspace_total_gb
- Availability: shows, seasons, episodes
- Type: number

#### Remaining disk space (%)

:::info
The free space on the selected Sonarr disk as a percentage of its total size, rounded to one decimal place. When you use this rule in the UI, Maintainerr lets you choose which Sonarr path to check. Like `Total disk space`, it only works for paths where Sonarr reports a total size.

:::

- Key: Sonarr.diskspace_remaining_percent
- Availability: shows, seasons, episodes
- Type: number

#### Number of missing episodes in season

:::info
The number of missing episodes in the current season.

:::

- Key: Sonarr.missing_episodes_season
- Availability: seasons, episodes
- Type: number

#### Number of missing episodes in show

:::info
The total number of missing episodes across the current show.

:::

- Key: Sonarr.missing_episodes_show
- Availability: shows, seasons, episodes
- Type: number

---

### Sportarr

Sportarr properties are available when a Sportarr server is configured for the rule group. Sportarr runs alongside Sonarr and Radarr, and all three can be configured at once. Sportarr treats leagues as shows, years as seasons, and events as episodes.

#### Date added

:::info
The date when the league was added to Sportarr.
:::

- Key: Sportarr.addDate
- Availability: shows
- Type: date

#### Is monitored

:::info
Indicates whether the league, season, or event is monitored. A season is monitored when at least one of its events is monitored.
:::

- Key: Sportarr.monitored
- Availability: shows, seasons, episodes
- Type: boolean

#### Sport

:::info
The sport assigned to the league.
:::

- Key: Sportarr.sport
- Availability: shows, seasons, episodes
- Type: text

#### League title

:::info
The Sportarr league title.
:::

- Key: Sportarr.leagueTitle
- Availability: shows, seasons, episodes
- Type: text

#### League ID

:::info
The Sportarr league ID.
:::

- Key: Sportarr.leagueId
- Availability: shows, seasons, episodes
- Type: number

#### Quality profile ID

:::info
The quality profile ID assigned to the league.
:::

- Key: Sportarr.qualityProfileId
- Availability: shows, seasons, episodes
- Type: number

#### Quality profile name

:::info
The quality profile name assigned to the league.
:::

- Key: Sportarr.qualityProfileName
- Availability: shows, seasons, episodes
- Type: text

#### Number of events

:::info
The number of events in the league or selected season.
:::

- Key: Sportarr.events
- Availability: shows, seasons
- Type: number

#### Number of downloaded events

:::info
The number of events with files in the league or selected season.
:::

- Key: Sportarr.downloadedEvents
- Availability: shows, seasons
- Type: number

#### Has upcoming events

:::info
Indicates whether the league or selected season has an event scheduled in the future. Sportarr uses an event's broadcast date (its scheduled air time) when available, otherwise its listed event date. Any scheduled event counts, whether monitored or not.
:::

- Key: Sportarr.hasFutureEvents
- Availability: shows, seasons
- Type: boolean

#### Season number (year)

:::info
The numeric year used as the Sportarr season number.
:::

- Key: Sportarr.seasonNumber
- Availability: seasons, episodes
- Type: number

#### Event number in season

:::info
The event's number within its Sportarr season.
:::

- Key: Sportarr.episodeNumber
- Availability: episodes
- Type: number

#### Event date

:::info
The event date, using the broadcast date when one is available.
:::

- Key: Sportarr.eventDate
- Availability: episodes
- Type: date

#### Event has a file

:::info
Indicates whether the event has a downloaded file.
:::

- Key: Sportarr.hasFile
- Availability: episodes
- Type: boolean

#### Event file path

:::info
The path of the event file. When using Docker, this is the path inside the container.
:::

- Key: Sportarr.filePath
- Availability: episodes
- Type: text

---

### Seerr

#### Requested by user

:::info
The username of the user who requested the media in Seerr. Supports Plex, Jellyfin, Emby, and local usernames.

:::

- Key: Seerr.addUser
- Availability: movies, shows, seasons, episodes
- Type: text

#### Request date

:::info
The date when the media was requested in Seerr.

:::

- Key: Seerr.requestDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Release/air date

:::info
The release or air date of the media in Seerr.

:::

- Key: Seerr.releaseDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Approval date

:::info
The date when the media request was approved in Seerr.

:::

- Key: Seerr.approvalDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Media downloaded date

:::info
The date when the media was downloaded in Seerr.

:::

- Key: Seerr.mediaAddedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Amount of requests

:::info
The total number of requests for the media in Seerr.

:::

- Key: Seerr.amountRequested
- Availability: movies, shows, seasons, episodes
- Type: number

#### Requested in Seerr

:::info
Indicates whether the media was requested in Seerr.

:::

- Key: Seerr.isRequested
- Availability: movies, shows, seasons, episodes
- Type: boolean

#### Watchlisted by (username)

:::info
List of Seerr users who have the movie or show in their watchlist. For seasons and episodes, this checks the parent show's watchlist.

:::

- Key: Seerr.watchlist_isListedByUsers
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### Is Watchlisted

:::info
Indicates whether any Seerr user has the movie or show in their watchlist. For seasons and episodes, this checks the parent show's watchlist.

:::

- Key: Seerr.watchlist_isWatchlisted
- Availability: movies, shows, seasons, episodes
- Type: boolean

---

### Ombi

:::note
Ombi holds one request per movie, and one request per user for a show, each covering the seasons and episodes that user asked for. A season or episode property therefore answers from the requests that cover it, and a show property from all of them.

:::

#### Requested by user

:::info
The Ombi username of the user who requested the media. A request made with Ombi's API key is listed under the alias that request carries.

:::

- Key: Ombi.addUser
- Availability: movies, shows, seasons, episodes
- Type: text

#### Request date

:::info
The date when the media was requested in Ombi. Where several requests cover the item, the earliest one.

:::

- Key: Ombi.requestDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Release/air date

:::info
The release date Ombi holds for the movie or show. For a season or episode it is the earliest air date among the requested episodes, because Ombi only stores air dates for the episodes someone actually requested.

:::

- Key: Ombi.releaseDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Approval date

:::info
The date when the media request was approved in Ombi. Ombi only stamps an approval that was given by hand, so an auto-approved request answers with its request date instead.

:::

- Key: Ombi.approvalDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Media downloaded date

:::info
The date when Ombi marked the request as available.

:::

- Key: Ombi.mediaAddedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Amount of requests

:::info
The number of Ombi requests covering the media. A movie is always 1 or 0.

:::

- Key: Ombi.amountRequested
- Availability: movies, shows, seasons, episodes
- Type: number

#### Requested in Ombi

:::info
Indicates whether the media was requested in Ombi.

:::

- Key: Ombi.isRequested
- Availability: movies, shows, seasons, episodes
- Type: boolean

---

### Tautulli

:::note
The `... by user` properties count one Plex user's viewing instead of everyone's. Selecting one adds a `User` field to the rule. See [Per-user watch statistics](./Rules.mdx#per-user-watch-statistics) for how you pick the user, and what happens if that account disappears.

:::

#### Viewed by (username)

:::info
List of Plex usernames who have viewed (according to Tautulli) the Plex item. The percentage for the item to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.seenBy
- Availability: movies
- Type: text[]

#### Users that watched every episode

:::info
List of users who have watched (according to Tautulli) every available episode of the Plex item. The percentage for an episode to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.sw_allEpisodesSeenBy
- Availability: shows, seasons
- Type: text[]

#### Users that watched at least one episode

:::info
List of users who have watched (according to Tautulli) at least one episode of the Plex item. The percentage for an episode to be considered as viewed is configured in the Tautulli settings. This rule is only available for shows.

:::

- Key: Tautulli.sw_watchers
- Availability: shows, seasons, episodes
- Type: text[]

#### Date added

:::info
The date when the Plex item was added to the server.

:::

- Key: Tautulli.addDate
- Availability: movies, shows, seasons, episodes
- Type: date

#### Times viewed

:::info
The number of times the Plex item has been viewed (according to Tautulli). The percentage for the Plex item to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.viewCount
- Availability: movies
- Type: number

#### Times viewed by user

:::info
The number of times the selected Plex user has viewed the Plex item (according to Tautulli). The percentage for the Plex item to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.viewCountByUser
- Availability: movies, shows, seasons, episodes
- Type: number

#### Watch time (minutes)

:::info
The total watch time, in minutes, of every Plex user together (according to Tautulli). This counts played minutes, not only completed views.

:::

- Key: Tautulli.watchTime
- Availability: movies, shows, seasons, episodes
- Type: number

#### Watch time by user (minutes)

:::info
The total watch time, in minutes, for the selected Plex user (according to Tautulli). This counts played minutes, not only completed views.

:::

- Key: Tautulli.watchTimeByUser
- Availability: movies, shows, seasons, episodes
- Type: number

#### Total views

:::info
The total number of views (according to Tautulli) for the Plex item. The percentage for an episode to be considered as viewed is configured in the Tautulli settings. This rule is only available for shows.

:::

- Key: Tautulli.sw_amountOfViews
- Availability: shows, seasons, episodes
- Type: number

#### Last view date

:::info
The date when the Plex item was last viewed (according to Tautulli). The percentage for the Plex item to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.lastViewedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Last view date by user

:::info
The date when the selected Plex user last viewed the Plex item (according to Tautulli). The percentage for the Plex item to be considered as viewed is configured in the Tautulli settings.

:::

- Key: Tautulli.lastViewedAtByUser
- Availability: movies, shows, seasons, episodes
- Type: date

#### Amount of watched episodes

:::info
The number of episodes that have been watched (according to Tautulli) for the Plex item. The percentage for an episode to be considered as viewed is configured in the Tautulli settings. This rule is only available for shows.

:::

- Key: Tautulli.sw_viewedEpisodes
- Availability: shows, seasons
- Type: number

#### Newest episode view date

:::info
The date when the newest episode of the Plex item was viewed (according to Tautulli). The percentage for an episode to be considered as viewed is configured in the Tautulli settings. This rule is only available for shows.

:::

- Key: Tautulli.sw_lastWatched
- Availability: shows, seasons
- Type: date

#### Last play date (including unfinished)

:::info
The date of the last playback session Tautulli recorded for the Plex item, however much of it was played.

Unlike `Tautulli.lastViewedAt`, this ignores the percentage configured in the Tautulli settings and the collection's `Watched percent override`, so a session someone abandoned after a minute still counts.

:::

- Key: Tautulli.lastPlayedAt
- Availability: movies, shows, seasons, episodes
- Type: date

---

### Tracearr

:::note
Tracearr rules are available for all supported media servers. These rule properties only appear when Tracearr is configured. The watched percentage used to decide whether a play counts as "viewed" can be overridden at the collection level using the same `Watched percent override` setting shared with Tautulli. Tracearr does not backfill media-server history, so only watch events recorded after Tracearr was connected to your media server are reflected in these rules. In the date properties, a session that is still going on counts with the time it started.

The `... by user` properties count one user's viewing instead of everyone's. Selecting one adds a `User` field to the rule. See [Per-user watch statistics](./Rules.mdx#per-user-watch-statistics).

:::

#### Viewed by (username)

:::info
List of usernames who have viewed (according to Tracearr) the item.

:::

- Key: Tracearr.seenBy
- Availability: movies
- Type: text[]

#### Users that watched every episode

:::info
List of usernames who have watched (according to Tracearr) every available episode of the item. For a regular season, this leaves out specials that Jellyfin lists in it. They count for season 0 and for the whole show.

:::

- Key: Tracearr.sw_allEpisodesSeenBy
- Availability: shows, seasons
- Type: text[]

#### Times viewed

:::info
The number of times the item has been viewed (according to Tracearr).

:::

- Key: Tracearr.viewCount
- Availability: movies
- Type: number

#### Times viewed by user

:::info
The number of times the selected user has viewed the item (according to Tracearr).

:::

- Key: Tracearr.viewCountByUser
- Availability: movies, shows, seasons, episodes
- Type: number

#### Watch time (minutes)

:::info
The total watch time, in minutes, of every user together (according to Tracearr). This counts played minutes, not only completed views.

:::

- Key: Tracearr.watchTime
- Availability: movies, shows, seasons, episodes
- Type: number

#### Watch time by user (minutes)

:::info
The total watch time, in minutes, for the selected user (according to Tracearr). This counts played minutes, not only completed views.

:::

- Key: Tracearr.watchTimeByUser
- Availability: movies, shows, seasons, episodes
- Type: number

#### Last view date

:::info
The date when the item was last viewed (according to Tracearr).

:::

- Key: Tracearr.lastViewedAt
- Availability: movies, shows, seasons, episodes
- Type: date

#### Last view date by user

:::info
The date when the selected user last viewed the item (according to Tracearr).

:::

- Key: Tracearr.lastViewedAtByUser
- Availability: movies, shows, seasons, episodes
- Type: date

#### Total views

:::info
The total number of views (according to Tracearr) for the item. This rule is only available for shows.

:::

- Key: Tracearr.sw_amountOfViews
- Availability: shows, seasons, episodes
- Type: number

#### Amount of watched episodes

:::info
The number of episodes that have been watched (according to Tracearr) for the item. This rule is only available for shows.

:::

- Key: Tracearr.sw_viewedEpisodes
- Availability: shows, seasons
- Type: number

#### Newest episode view date

:::info
The date when the newest episode of the item was viewed (according to Tracearr). This rule is only available for shows. It is unknown when something was watched but no watched play has both a season and an episode number.

:::

- Key: Tracearr.sw_lastWatched
- Availability: shows, seasons
- Type: date

#### Users that watched at least one episode

:::info
List of usernames who have watched (according to Tracearr) at least one episode of the item. This rule is only available for shows.

:::

- Key: Tracearr.sw_watchers
- Availability: shows, seasons, episodes
- Type: text[]

#### Last play date (including unfinished)

:::info
The date of the last playback session Tracearr recorded for the item, however much of it was played.

Unlike `Tracearr.lastViewedAt`, this ignores the watched threshold and the collection's `Watched percent override`, so a session someone abandoned early still counts.

:::

- Key: Tracearr.lastPlayedAt
- Availability: movies, shows, seasons, episodes
- Type: date

---

### Streamystats

:::note
Streamystats is only available when Jellyfin is the active media server, and these rule properties only appear when Streamystats is configured. Maintainerr authenticates to Streamystats with your Jellyfin API key, so only public Streamystats watchlists are visible to these rules. Maintainerr rebuilds that public-watchlist membership snapshot for each rule-group run and reuses it across items during that run.

The `... by user` properties count one Jellyfin user's viewing instead of everyone's. Selecting one adds a `User` field to the rule. See [Per-user watch statistics](./Rules.mdx#per-user-watch-statistics). Streamystats does not track watching per season, so those three are unavailable for seasons.

:::

#### Is in a watchlist

:::info
Indicates whether the item is present in at least one public Streamystats watchlist.

If Maintainerr cannot fetch the current public-watchlist snapshot, this rule is treated as unknown for that evaluation instead of `false`.

:::

- Key: Streamystats.isInWatchlist
- Availability: movies, shows, seasons, episodes
- Type: boolean

#### Is in a watchlist (incl. parents)

:::info
Indicates whether the season or episode, or its parent season/show, is present in at least one public Streamystats watchlist.

Use this parent-inclusive rule for season or episode rules when a Streamystats watchlist contains the parent show item ID. If Maintainerr cannot fetch the item's metadata or the current public-watchlist snapshot, this rule is treated as unknown for that evaluation instead of `false`.

:::

- Key: Streamystats.isInWatchlist_including_parent
- Availability: seasons, episodes
- Type: boolean

#### In watchlist of (username)

:::info
List of Streamystats usernames whose public watchlists contain the item.

If the item is not present in any public Streamystats watchlist, this returns an empty list. If Maintainerr cannot resolve the watchlist owners back to Jellyfin users, this rule is treated as unknown for that evaluation instead of returning an empty list.

:::

- Key: Streamystats.watchlistedByUsers
- Availability: movies, shows, seasons, episodes
- Type: text[]

#### In watchlist of (username) (incl. parents)

:::info
List of Streamystats usernames whose public watchlists contain the season or episode, or its parent season/show.

Use this parent-inclusive rule for season or episode rules when a Streamystats watchlist contains the parent show item ID. If the item and its parents are not present in any public Streamystats watchlist, this returns an empty list. If Maintainerr cannot fetch the item's metadata, the public-watchlist snapshot, or resolve the watchlist owners back to Jellyfin users, this rule is treated as unknown for that evaluation instead of returning an empty list.

:::

- Key: Streamystats.watchlistedByUsers_including_parent
- Availability: seasons, episodes
- Type: text[]

#### Times viewed by user

:::info
The number of times the selected Jellyfin user has viewed the item (according to Streamystats).

:::

- Key: Streamystats.viewCountByUser
- Availability: movies, shows, episodes
- Type: number

#### Watch time (minutes)

:::info
The total watch time, in minutes, of every Jellyfin user together (according to Streamystats). This counts played minutes, not only completed views.

Streamystats records nothing against a season, so this property is unavailable for seasons. If Maintainerr cannot read the item's Streamystats details, the value is treated as unknown.

:::

- Key: Streamystats.watchTime
- Availability: movies, shows, episodes
- Type: number

#### Watch time by user (minutes)

:::info
The total watch time, in minutes, for the selected Jellyfin user (according to Streamystats). This counts played minutes, not only completed views.

:::

- Key: Streamystats.watchTimeByUser
- Availability: movies, shows, episodes
- Type: number

#### Last view date by user

:::info
The date when the selected Jellyfin user last viewed the item (according to Streamystats).

:::

- Key: Streamystats.lastViewedAtByUser
- Availability: movies, shows, episodes
- Type: date

#### Last play date (including unfinished)

:::info
The date the item was last played by anyone, according to Streamystats. Streamystats records every session it sees, so a play someone stopped early counts too. This property covers all users, while `Last view date by user` answers for the one user you pick.

Streamystats builds a show's numbers from its episodes and records nothing against a season, so this property is unavailable for seasons. If Maintainerr cannot read the item's Streamystats details, the value is treated as unknown instead of "never played".

:::

- Key: Streamystats.lastPlayedAt
- Availability: movies, shows, episodes
- Type: date
