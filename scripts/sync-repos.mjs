#!/usr/bin/env node
/**
 * sync-repos.mjs — refresh src/data/projects.json from GitHub via `gh`.
 *
 * Preserves hand-curated fields (tagline, description, functions, techStack,
 * category, featured) for repos already in projects.json. New public,
 * non-fork, non-archived repos are appended with placeholder copy to be
 * edited by hand. Repos that no longer exist on GitHub are dropped.
 *
 * Usage: npm run sync-projects   (requires `gh` authenticated)
 */

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const USERNAME = 'amitachengode'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA_PATH = join(ROOT, 'src/data/projects.json')
// Excluded for now: game-related repos
const SKIP = new Set([`${USERNAME}.github.io`, USERNAME, 'godot-base-template'])

// Match curated entries to repos by the repo-name segment of repoUrl,
// falling back to the display name, so pretty names survive syncs.
function repoKey(p) {
  try {
    const seg = new URL(p.repoUrl).pathname.split('/').filter(Boolean).pop()
    if (seg) return seg.toLowerCase()
  } catch { /* fall through */ }
  return p.name.toLowerCase()
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function ghJson(args) {
  const out = execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
  return JSON.parse(out)
}

const repos = ghJson([
  'repo', 'list', USERNAME, '--limit', '100', '--visibility', 'public',
  '--json', 'name,description,url,homepageUrl,languages,diskUsage,pushedAt,isFork,isArchived,isPrivate',
])

const existing = JSON.parse(readFileSync(DATA_PATH, 'utf8'))
const byRepo = new Map(existing.map((p) => [repoKey(p), p]))

const next = []
for (const repo of repos) {
  if (repo.isPrivate || repo.isFork || repo.isArchived || SKIP.has(repo.name)) continue
  if (!repo.diskUsage) continue // skip empty repos

  const prev = byRepo.get(repo.name.toLowerCase())
  const langs = (repo.languages ?? []).map((l) => l.node?.name).filter(Boolean)

  next.push({
    id: prev?.id ?? slugify(repo.name),
    name: prev?.name ?? repo.name,
    description:
      prev?.description ??
      repo.description ??
      `Public repository: ${repo.name}.`,
    functions: prev?.functions ?? [],
    techStack: prev?.techStack?.length ? prev.techStack : langs,
    category: prev?.category ?? 'misc',
    repoUrl: repo.url,
    liveUrl: repo.homepageUrl || null,
    featured: prev?.featured ?? false,
    updatedAt: repo.pushedAt?.slice(0, 10) ?? prev?.updatedAt ?? '',
    status: prev?.status,
    notes: prev?.notes,
  })
}

next.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''))
writeFileSync(DATA_PATH, JSON.stringify(next, null, 2) + '\n')

const added = next.filter((p) => !existing.some((e) => repoKey(e) === repoKey(p)))
const removed = existing.filter((e) => !next.some((p) => repoKey(p) === repoKey(e)))
console.log(`projects.json: ${next.length} entries`)
if (added.length) console.log('added:', added.map((p) => p.name).join(', '))
if (removed.length) console.log('removed:', removed.map((p) => p.name).join(', '))
