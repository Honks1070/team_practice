// 画面の外枠（lib/html.js）のテスト。動かし方: node --test

import { test } from 'node:test';
import assert from 'node:assert/strict';

const { page } = await import('../lib/html.js');
const { nav } = await import('../shared/nav.js');

test('ハンバーガーボタンが、ナビを指して閉じた状態で入っている', () => {
  const html = page('テスト', '<p>本文</p>');
  assert.match(html, /<button type="button" class="menu-toggle"[^>]*aria-controls="site-nav"[^>]*aria-expanded="false"/);
  assert.match(html, /<nav id="site-nav">/);
});

test('nav.js のリンクがすべてナビに入っている', () => {
  const html = page('テスト', '');
  for (const item of nav) {
    assert.ok(html.includes(`href="${item.href}"`), `${item.href} がありません`);
  }
});

test('タイトルはエスケープされる', () => {
  const html = page('<script>alert(1)</script>', '');
  assert.ok(!html.includes('<title><script>'));
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});
