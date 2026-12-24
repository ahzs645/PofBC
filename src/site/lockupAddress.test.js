// The address bar following the generator. What matters is what is left in the address once things
// settle, and that a write which finishes late never lands on something newer.

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CONFIG_PARAM, ERAS, buildConfigUrl, toConfig } from './configFormat.js'
import { DEFAULTS } from './lockupDefaults.js'
import { applyUpdate } from './lockupReducer.js'
import { createLockupAddress, lockupIn, lockupUrl, withEditsSince, withLockup } from './lockupAddress.js'
import { SHARE_PARAM, buildShareUrl, decodeShare, encodeShare, readShareToken, shareKey } from './shareLink.js'

const engineReady = await encodeShare(DEFAULTS).then(() => false).catch(() => 'run `npm run vendor:build` first')

const HOME = 'https://example.org/PofBC/?utm=x#top'
const DELAY = 5
const settle = (time = DELAY * 6) => new Promise((resolve) => { setTimeout(resolve, time) })
const change = (patch, from = DEFAULTS) => applyUpdate(from, patch)
const param = (href, key) => new URL(href).searchParams.get(key)

/** The hook and the browser, without either: an address, and the state the page would be holding. */
const page = (start = HOME, options = {}) => {
  const it = { href: start, writes: [], state: DEFAULTS, active: true }
  it.address = createLockupAddress({
    delay: DELAY,
    href: () => it.href,
    write: (next) => { it.writes.push(next); it.href = next },
    onRestore: (restored, base) => it.show(withEditsSince(restored, base, it.state)),
    ...options
  })
  it.show = (state, active = it.active) => {
    it.state = state
    it.active = active
    it.address.follow(state, active)
  }
  // In the order the hook does it: what the address holds is read before anything is written.
  it.address.read()
  it.show(DEFAULTS)
  return it
}

const held = (token) => Promise.resolve(token)

// ── The address, without the engine ──────────────────────────────────────────────────────────────

test('a lockup is put in an address and taken out of it with the rest left alone', () => {
  const custom = withLockup(HOME, 's=abc')
  assert.equal(param(custom, 's'), 'abc')
  assert.equal(param(custom, 'utm'), 'x')
  assert.equal(new URL(custom).hash, '#top')
  assert.equal(lockupIn(custom), 's=abc')
  assert.equal(withLockup(custom), HOME)
  assert.equal(param(withLockup(`${HOME.replace('#top', '')}&c={}`, 's=abc'), 'c'), null, 'never both forms')
})

test('the defaults keep the address clean, and going back to them cleans it again', async () => {
  const it = page(HOME, { encode: () => held('abc') })
  await settle()
  assert.deepEqual(it.writes, [])
  it.show(change({ layout: 'columns' }))
  await settle()
  assert.equal(param(it.href, 's'), 'abc')
  it.show(DEFAULTS)
  assert.equal(it.href, HOME)
  assert.equal(await lockupUrl(DEFAULTS, `${HOME.replace('#top', '')}&s=old#top`), HOME)
})

test('an identity nothing has been changed in is only named', async () => {
  const unused = () => { throw new Error('nothing to compress') }
  for (const era of ERAS.filter((id) => id !== DEFAULTS.era)) {
    const it = page(HOME, { encode: unused })
    it.show(change({ era }))
    assert.equal(it.href, `https://example.org/PofBC/?utm=x&era=${era}#top`)
    assert.equal(await lockupUrl(it.state, HOME), it.href, 'Copy link gives the address on screen')

    const reloaded = page(it.href, { encode: unused })
    await settle()
    assert.equal(shareKey(reloaded.state), shareKey(it.state), era)
    assert.equal(reloaded.state.wordmarkTouched, false, 'nothing counts as chosen by hand')
    assert.deepEqual(reloaded.writes, [])

    reloaded.show(DEFAULTS)
    assert.equal(reloaded.href, HOME)
  }
})

test('the first change to a named identity takes its name out of the address', async () => {
  const it = page('https://example.org/PofBC/?era=document', { encode: () => held('abc') })
  await settle()
  it.show(change({ documentLayout: 'government' }, it.state))
  await settle()
  assert.equal(it.href, 'https://example.org/PofBC/?s=abc')
  assert.equal(param(buildConfigUrl(it.state, 'https://example.org/PofBC/?era=flag'), 'era'), null)
})

test('an identity that does not exist is left in the address and opens nothing', async () => {
  const it = page('https://example.org/PofBC/?era=nope')
  await settle()
  assert.equal(it.state, DEFAULTS)
})

test('the preview surface is not part of the lockup', async () => {
  const it = page(HOME, { encode: () => held('abc') })
  it.show(change({ backdrop: 'dark' }))
  await settle()
  assert.equal(it.href, HOME)
})

test('typing writes once, after it pauses', async () => {
  const encoded = []
  const it = page(HOME, { encode: (state) => { encoded.push(state.program); return held(state.program) } })
  for (const program of ['R', 'Re', 'Res', 'Rese']) it.show(change({ program }))
  assert.deepEqual(it.writes, [])
  await settle()
  assert.deepEqual(encoded, ['Rese'])
  assert.equal(it.writes.length, 1)
  assert.equal(param(it.href, 's'), 'Rese')
})

test('a slow write never lands on a newer choice, another view or an address Back restored', async () => {
  const waiting = []
  const slow = { encode: () => new Promise((resolve) => { waiting.push(resolve) }) }

  const newer = page(HOME, slow)
  newer.show(change({ program: 'first' }))
  await settle()
  newer.show(change({ program: 'second' }))
  await settle()
  waiting[1]('second')
  await settle()
  waiting[0]('first')
  await settle()
  assert.deepEqual(newer.writes.map((href) => param(href, 's')), ['second'])

  waiting.length = 0
  const left = page(HOME, slow)
  left.show(change({ program: 'first' }))
  await settle()
  left.show(left.state, false)
  left.href = 'https://example.org/PofBC/?view=gallery'
  waiting[0]('first')
  await settle()
  assert.deepEqual(left.writes, [])

  // Back changes the address before the page has been told.
  waiting.length = 0
  const back = page(HOME, slow)
  back.show(change({ program: 'first' }))
  await settle()
  back.href = 'https://example.org/PofBC/?view=gallery'
  waiting[0]('first')
  await settle()
  assert.deepEqual(back.writes, [])
})

test('another view is never written to, and coming back puts the lockup there at once', async () => {
  const it = page(HOME, { encode: (state) => held(state.program) })
  const custom = change({ program: 'mine' })
  it.show(custom)
  await settle()
  it.address.leave()
  it.href = 'https://example.org/PofBC/?view=gallery'
  it.show(custom, false)
  await settle()
  assert.equal(it.href, 'https://example.org/PofBC/?view=gallery')

  it.href = 'https://example.org/PofBC/'
  it.show(custom, true)
  assert.equal(param(it.href, 's'), 'mine')
})

test('leaving before a change is written leaves it readable in the entry left behind', async () => {
  const it = page(HOME, { encode: () => held('late') })
  const custom = change({ layout: 'columns', markColor: '#c0bfbf' })
  it.show(custom)
  it.address.leave()
  assert.deepEqual(JSON.parse(param(it.href, CONFIG_PARAM)), toConfig(custom))
  await settle()
  assert.equal(param(it.href, SHARE_PARAM), null)
  assert.equal(it.writes.length, 1)
})

test('a link that cannot be read stays until something is changed', async () => {
  for (const decode of [() => held(null), () => Promise.reject(new Error('offline'))]) {
    const start = 'https://example.org/?s=broken'
    const it = page(start, { decode, encode: () => held('new') })
    await settle()
    assert.equal(it.href, start)
    assert.equal(it.state, DEFAULTS)
    it.show(change({ layout: 'columns' }))
    await settle()
    assert.equal(param(it.href, 's'), 'new')
  }
})

test('without the engine the address takes the readable form', async () => {
  const it = page(HOME, { encode: () => Promise.reject(new Error('offline')) })
  it.show(change({ layout: 'columns' }))
  await settle()
  assert.equal(JSON.parse(param(it.href, CONFIG_PARAM)).lockup, 'columns')
})

test('a browser that refuses the write does not take the page down', async () => {
  const it = page(HOME, { encode: () => held('abc'), write: () => { throw new Error('SecurityError') } })
  it.show(change({ layout: 'columns' }))
  await settle()
  it.show(DEFAULTS)
  assert.equal(it.href, HOME)
})

test('pasted text is held to the length a link restores', () => {
  const long = change({ source: 'manual', manualMinistry: 'x'.repeat(50000) })
  assert.ok(shareKey(long).length < 1000)
  assert.ok(buildConfigUrl(long, HOME).length < 1000)
})

// ── Round trips, with the engine ─────────────────────────────────────────────────────────────────

const LOCKUPS = {
  'a crest lockup': [{ layout: 'columns' }, { markAlign: 'centre', clearSpace: 'generous', background: 'none' }],
  'a crest lockup with typed wording': [{ source: 'manual' }, { manualMinistry: 'Ministry of\nForests & Ranges – é', program: 'Research' }],
  'two inks': [{ linkColors: false }, { textColor: '#e3a82b' }],
  'the flag': [{ era: 'flag' }, { flagSymbol: 'badge', flagProvince: true, flagExtra: 'Regional office' }],
  'the arms': [{ era: 'crest' }, { crestBold: true, crestExtra: 'Research Branch', crestExtraStep: 'smaller' }],
  'the current mark in French': [{ era: 'current' }, { currentMinistry: 'HLTH' }, { language: 'fr' }],
  'a current mark with no published wording': [{ era: 'current' }, { ministry: 'Ministry of Lands, Parks and Housing' }],
  'a historic heading': [{ era: 'document' }, { documentLayout: 'government', documentMarkColor: '#123456' }]
}

test('every identity survives a reload of the address it wrote', { skip: engineReady }, async () => {
  for (const [name, patches] of Object.entries(LOCKUPS)) {
    const it = page()
    it.show(patches.reduce((state, patch) => applyUpdate(state, patch), DEFAULTS))
    await settle()
    assert.ok(param(it.href, SHARE_PARAM), name)
    assert.equal(param(it.href, 'utm'), 'x')
    assert.ok(it.href.length < 500, `${name}: ${it.href.length}`)
    assert.equal(await lockupUrl(it.state, HOME), it.href, 'Copy link gives the address on screen')

    const reloaded = page(it.href)
    await settle()
    assert.equal(shareKey(reloaded.state), shareKey(it.state), name)
    assert.deepEqual(reloaded.writes, [], `${name}: opening a link leaves it as it is`)
  }
})

test('a long link to an unchanged identity opens, and is shortened', { skip: engineReady }, async () => {
  const it = page(await buildShareUrl(change({ era: 'document' }), 'https://example.org/PofBC/?era=flag'))
  assert.equal(param(it.href, 'era'), null)
  await settle()
  assert.equal(it.state.era, 'document')
  assert.equal(it.href, 'https://example.org/PofBC/?era=document')
})

test('a listed ministry with no published mark comes back as that choice', { skip: engineReady }, async () => {
  const name = 'Ministry of Lands, Parks and Housing'
  const state = [{ era: 'current' }, { ministry: name }].reduce(applyUpdate, DEFAULTS)
  const it = page(await buildShareUrl(state, HOME))
  await settle()
  assert.deepEqual(
    [it.state.source, it.state.ministry, it.state.currentName, it.state.currentNameTouched],
    ['list', name, name, false]
  )
})

test('Back restores the address it returns to, and keeps the page as it was where nothing moved', { skip: engineReady }, async () => {
  const it = page()
  const first = change({ layout: 'columns' })
  it.show(first)
  await settle()
  const entry = it.href

  // Away and back: the state in hand is that entry's, so nothing is replaced.
  it.address.leave()
  it.show(first, false)
  it.address.read()
  it.show(first, true)
  await settle()
  assert.equal(it.state, first)

  // Another lockup was opened meanwhile, on an entry of its own.
  it.href = HOME
  it.show(change({ era: 'flag' }))
  await settle()
  assert.notEqual(it.href, entry)
  it.href = entry
  it.address.read()
  it.show(it.state)
  await settle()
  assert.equal(shareKey(it.state), shareKey(first))
  assert.equal(it.href, entry)

  // And an entry with nothing in its address is the defaults.
  it.href = HOME
  it.address.read()
  await settle()
  assert.equal(shareKey(it.state), shareKey(DEFAULTS))
  assert.equal(it.href, HOME)
})

test('a readable link opens, stays as written, and gives way to the first change', { skip: engineReady }, async () => {
  const start = `https://example.org/?utm=x&${CONFIG_PARAM}=${encodeURIComponent('{"lockup":"columns"}')}`
  const it = page(start)
  await settle()
  assert.equal(it.state.layout, 'columns')
  assert.equal(it.href, start)
  it.show(change({ program: 'Research' }, it.state))
  await settle()
  assert.equal(param(it.href, CONFIG_PARAM), null)
  const restored = await decodeShare(readShareToken(new URL(it.href).search))
  assert.deepEqual([restored.layout, restored.program], ['columns', 'Research'])
})

test('a change made while a link is still being read is kept', { skip: engineReady }, async () => {
  let open
  const start = await buildShareUrl(change({ layout: 'columns', program: 'Linked' }), HOME)
  const it = page(start, { decode: async (token) => { await new Promise((resolve) => { open = resolve }); return decodeShare(token) } })
  it.show(change({ program: 'Typed' }))
  await settle()
  assert.equal(it.href, start, 'nothing is written over a link that has yet to open')
  open()
  await settle()
  assert.deepEqual([it.state.layout, it.state.program], ['columns', 'Typed'])
  assert.notEqual(it.href, start)
})
