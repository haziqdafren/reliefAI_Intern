/**
 * Downloads offered under an episode, keyed by YouTube video ID.
 *
 * The feed cannot supply these — they appear as prose inside the description —
 * so a new episode's worksheet or quiz needs an entry here. Both the live
 * endpoint and the bundled copy in src/data/podcast.ts read from this one
 * place, so they can never disagree.
 *
 * The leading underscore keeps Vercel from exposing this file as a route.
 */

const EPISODE_RESOURCES = {
  sUf9V88CnsI: [
    {
      label: 'Are You a Perfectionist — self-check quiz',
      url: 'https://bit.ly/4h7DOSj',
      meta: 'PDF',
    },
  ],
  FUu1wLMKkGs: [
    {
      label: 'Identify Your Core Intrinsic Values exercise',
      url: 'https://therethin.kit.com/67f53a9b69',
      meta: 'Free download',
    },
  ],
};

module.exports = { EPISODE_RESOURCES };
