// アプリを追加するときは、この配列に1件分をコピーして編集してください。
// url には GitHub Releases の APK ダウンロード URL を指定します。
const apps = [
  { name: '学習タイマー', english: 'COUNTDOWN', description: '勉強の時間をカウントするタイマーアプリ。', category: 'TIME', version: '1.15.3', icon: '◷', color: 'lavender', url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/countdown-1.15.3-debug.apk' },
  { name: '付箋', english: 'STICKY NOTES', description: 'ちょっとしたことを書き留める、付箋アプリ。', category: 'MEMO', version: '1.0.6', icon: '▤', color: 'yellow', url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/StickyNotes-Android-v1.0.6-debug.apk' },
  { name: '町歩き記録', english: 'MACHI ARUKI LOG', description: '町歩きの記録を残すアプリ。', category: 'LIFESTYLE', version: '1.0.1', icon: '⌁', color: 'mint', url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/machi-aruki-log-1.0.1.apk' },
  { name: 'app-debug.apk', english: 'ANDROID APP', description: 'GitHub Releasesで公開中のAndroidアプリ。', category: 'APP', version: '', icon: '✳', color: 'peach', url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/app-debug.apk' },
  { name: 'default.apk', english: 'ANDROID APP', description: 'GitHub Releasesで公開中のAndroidアプリ。', category: 'APP', version: '', icon: '✎', color: 'blue', url: 'https://github.com/kodomonorio-ui/my-apps/releases/download/1/default.apk' }
];

const list = document.querySelector('#app-list');
for (const app of apps) {
  const card = document.createElement('article');
  card.className = 'app-card';
  const top = document.createElement('div'); top.className = 'card-top';
  const icon = document.createElement('div'); icon.className = `app-icon ${app.color}`; icon.textContent = app.icon; icon.setAttribute('aria-hidden', 'true');
  const category = document.createElement('span'); category.className = 'category'; category.textContent = app.category;
  top.append(icon, category);
  const en = document.createElement('p'); en.className = 'app-english'; en.textContent = app.english;
  const title = document.createElement('h3'); title.textContent = app.name;
  const description = document.createElement('p'); description.className = 'app-description'; description.textContent = app.description;
  const bottom = document.createElement('div'); bottom.className = 'card-bottom';
  const meta = document.createElement('span'); meta.textContent = app.version ? `ANDROID · v${app.version}` : 'ANDROID · APK';
  const link = document.createElement('a'); link.href = app.url; link.className = 'download'; link.setAttribute('aria-label', `${app.name}のAPKをダウンロード`); link.textContent = 'APKをダウンロード';
  bottom.append(meta, link); card.append(top, en, title, description, bottom); list.append(card);
}
