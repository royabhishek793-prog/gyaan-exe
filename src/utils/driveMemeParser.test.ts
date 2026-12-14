import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanDriveMemeName,
  decodeHtmlEntities,
  isValidDriveFileId,
  parseDriveEmbeddedFolderHtml,
  queryDriveMemes,
} from './driveMemeParser';

test('parseDriveEmbeddedFolderHtml extracts only valid image files and skips subfolders', () => {
  const sampleHtml = `
    <div id="entry-1nPBGQgIh-j4ym6FICAEgPFvR_4X3J7-3">
      <a href="https://drive.google.com/drive/folders/1nPBGQgIh-j4ym6FICAEgPFvR_4X3J7-3">
        <div class="flip-entry-title">Various &amp; templates (no HD)</div>
      </a>
    </div>
    <div id="entry-1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g">
      <a href="https://drive.google.com/file/d/1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g/view">
        <div class="flip-entry-title">Distracted Boyfriend &amp; Girlfriend&#39;s Glare.png</div>
      </a>
    </div>
    <div id="entry-1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N">
      <a href="https://drive.google.com/file/d/1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N/view">
        <div class="flip-entry-title">This is fine - 04.jpg</div>
      </a>
    </div>
    <div id="entry-1abcDEFghiJKLmnoPQRstu">
      <a href="https://drive.google.com/file/d/1abcDEFghiJKLmnoPQRstu/view">
        <div class="flip-entry-title">README.txt</div>
      </a>
    </div>
  `;

  const parsed = parseDriveEmbeddedFolderHtml(sampleHtml);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].id, '1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g');
  assert.equal(parsed[0].name, "Distracted Boyfriend & Girlfriend's Glare");
  assert.equal(parsed[0].thumbUrl, '/api/drive-meme-image/1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g?w=480');
  assert.equal(parsed[1].name, 'This is fine - 04');
});

test('queryDriveMemes performs multi-term case-insensitive search and pagination', () => {
  const items = [
    {
      id: '1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g',
      name: 'Distracted Boyfriend',
      fileName: 'Distracted Boyfriend.png',
      viewUrl: 'https://drive.google.com/file/d/1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g/view',
      thumbUrl: '/api/drive-meme-image/1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g?w=480',
      fullUrl: '/api/drive-meme-image/1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g?w=1000',
    },
    {
      id: '1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N',
      name: 'This Is Fine Dog Fire',
      fileName: 'This Is Fine Dog Fire.jpg',
      viewUrl: 'https://drive.google.com/file/d/1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N/view',
      thumbUrl: '/api/drive-meme-image/1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N?w=480',
      fullUrl: '/api/drive-meme-image/1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N?w=1000',
    },
    {
      id: '163OYpnD-u4x26McazriPapeFCu8Q-8SJ',
      name: 'Expanding Brain Cosmic',
      fileName: 'Expanding Brain Cosmic.png',
      viewUrl: 'https://drive.google.com/file/d/163OYpnD-u4x26McazriPapeFCu8Q-8SJ/view',
      thumbUrl: '/api/drive-meme-image/163OYpnD-u4x26McazriPapeFCu8Q-8SJ?w=480',
      fullUrl: '/api/drive-meme-image/163OYpnD-u4x26McazriPapeFCu8Q-8SJ?w=1000',
    },
  ];

  const found = queryDriveMemes(items, 'dog fire', 1, 10);
  assert.equal(found.total, 1);
  assert.equal(found.items[0].id, '1hd9YtAeR7GC3ugY_VgUlLvYljZO69M9N');
  assert.equal(found.hasMore, false);

  const page1 = queryDriveMemes(items, '', 1, 2);
  assert.equal(page1.items.length, 2);
  assert.equal(page1.hasMore, true);

  const page2 = queryDriveMemes(items, '', 2, 2);
  assert.equal(page2.items.length, 1);
  assert.equal(page2.hasMore, false);
});

test('isValidDriveFileId and cleanDriveMemeName enforce safe Drive identifiers', () => {
  assert.equal(isValidDriveFileId('1CH8c0X8dROWqo2p1ZetEqexkQ8TVp27g'), true);
  assert.equal(isValidDriveFileId('../etc/passwd'), false);
  assert.equal(isValidDriveFileId('short'), false);
  assert.equal(cleanDriveMemeName('  Spongebob   Pointing.JPEG '), 'Spongebob Pointing');
  assert.equal(decodeHtmlEntities('&quot;Good Question&quot; &amp; More'), '"Good Question" & More');
});
