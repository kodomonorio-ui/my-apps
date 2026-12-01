// アプリを追加するには、以下の項目をコピーして名前・説明・URLを編集します。
const apps = [
  {
    name: '手書きメモ',
    description: '手書きでメモを残せるアプリです。',
    url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/app-debug.apk'
  },
  {
    name: '学習タイマー',
    description: '勉強の時間をカウントするタイマーアプリです。',
    url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/countdown-1.15.3-debug.apk'
  },
  {
    name: '付箋',
    description: 'ちょっとしたことを書き留める、付箋アプリです。',
    url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/StickyNotes-Android-v1.0.6-debug.apk'
  },
  {
    name: '町歩き記録',
    description: '町歩きの記録を残すアプリです。',
    url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/machi-aruki-log-1.0.1.apk'
  },
  {
    name: 'default.apk',
    description: 'GitHub Releasesで公開中のAndroidアプリです。',
    url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/default.apk'
  }
];

const list = document.querySelector('#app-list');
for (const app of apps) {
  const details = document.createElement('details');
  const heading = document.createElement('summary');
  heading.textContent = app.name;
  const description = document.createElement('p');
  description.textContent = app.description;
  const link = document.createElement('a');
  link.href = app.url;
  link.textContent = app.url;
  details.append(heading, description, link);
  list.append(details);
}
