#!/usr/bin/env node
/**
 * Refresh the episode list bundled in src/data/podcast.ts from the YouTube feed.
 *
 * The live site reads /api/episodes, so new uploads appear without a redeploy.
 * The bundled copy is the fallback shown when that request cannot be made —
 * offline, during local development (where /api does not run), or if the feed
 * is down. Keeping it current means visitors never see a months-old list.
 *
 * Run after a new episode is published:
 *     node scripts/refresh-episodes.js
 */

const fs = require('fs');
const path = require('path');

const { fetchFeedWithRetry } = require('../api/_fetchFeed');
const { trimDescription } = require('../api/_trimDescription');
const { EPISODE_RESOURCES } = require('../api/_episodeResources');

const CHANNEL_ID = process.env.PODCAST_YOUTUBE_CHANNEL_ID || 'UClg8e8IZ9OnHOaao-zOPrXA';
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const TARGET = path.join(__dirname, '..', 'src', 'data', 'podcast.ts');
const START = 'export const PODCAST_EPISODES: PodcastEpisode[] = [';
const END = '];';

const XML_ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&#39;': "'",
};

const decodeEntities = (text) =>
  text
    .replace(/&(?:amp|lt|gt|quot|apos|#39);/g, (match) => XML_ENTITIES[match])
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));

const firstMatch = (source, pattern) => {
  const found = source.match(pattern);
  return found ? decodeEntities(found[1]) : '';
};

/** Same shape the endpoint returns, so the page cannot tell them apart. */
const parseFeed = (xml) =>
  (xml.match(/<entry>[\s\S]*?<\/entry>/g) || [])
    .map((entry) => {
      const youtubeId = firstMatch(entry, /<yt:videoId>(.*?)<\/yt:videoId>/);
      const title = firstMatch(entry, /<title>([\s\S]*?)<\/title>/);
      const published = firstMatch(entry, /<published>(.*?)<\/published>/);
      const description = firstMatch(
        entry,
        /<media:description>([\s\S]*?)<\/media:description>/
      );
      if (!youtubeId || !title) return null;
      return {
        youtubeId,
        title,
        date: published.slice(0, 10),
        description: trimDescription(description),
        resources: EPISODE_RESOURCES[youtubeId],
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((episode, index, all) => ({ ...episode, number: all.length - index }));

const toSource = (episodes) =>
  episodes
    .map((episode) => {
      const lines = [
        '  {',
        `    number: ${episode.number},`,
        `    title: ${JSON.stringify(episode.title)},`,
        `    date: ${JSON.stringify(episode.date)},`,
        `    description: ${JSON.stringify(episode.description)},`,
        `    youtubeId: ${JSON.stringify(episode.youtubeId)},`,
      ];
      if (episode.resources?.length) {
        lines.push('    resources: [');
        for (const resource of episode.resources) {
          const meta = resource.meta ? `, meta: ${JSON.stringify(resource.meta)}` : '';
          lines.push(
            `      { label: ${JSON.stringify(resource.label)}, url: ${JSON.stringify(resource.url)}${meta} },`
          );
        }
        lines.push('    ],');
      }
      lines.push('  },');
      return lines.join('\n');
    })
    .join('\n');

const main = async () => {
  const episodes = parseFeed(await fetchFeedWithRetry(FEED_URL, { deadlineMs: 30000 }));
  if (episodes.length === 0) throw new Error('Feed contained no usable entries');

  const file = fs.readFileSync(TARGET, 'utf8');
  const start = file.indexOf(START);
  if (start === -1) throw new Error(`Could not find "${START}" in ${TARGET}`);
  const end = file.indexOf(`\n${END}`, start);
  if (end === -1) throw new Error('Could not find the end of PODCAST_EPISODES');

  const updated =
    file.slice(0, start + START.length) + '\n' + toSource(episodes) + file.slice(end);
  fs.writeFileSync(TARGET, updated);

  console.log(`Wrote ${episodes.length} episodes to src/data/podcast.ts`);
  console.log(`Newest: EP ${episodes[0].number} — ${episodes[0].title} (${episodes[0].date})`);
};

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
