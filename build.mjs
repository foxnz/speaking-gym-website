// Makes index.html (English) and zh/index.html (Chinese) from the words below: node build.mjs
// Write only what the app can do today. The counts come from the app's own content files.
import { writeFile, mkdir, access } from 'node:fs/promises';
import { DOCS, MAIL } from './docs.mjs';
const SITE = 'https://foxnz.github.io/speaking-gym-website'; // the public address. It turns on the canonical, language and sharing links.
const W = {
  en: {
    lang: 'en', up: '', title: 'Speaking Gym: practise speaking English out loud', desc: 'Pick a question, say your answer, change one thing and say it again. For iPhone, iPad and Mac. In private testing, not on the App Store yet.', skip: 'Skip to the page',
    nav: [['#features', 'Features'], ['#devices', 'Devices'], ['#privacy', 'Privacy'], ['#questions', 'Questions']], other: ['中文', 'zh-Hans'],
    h1: 'Say it once.<br>Say it better.', lead: 'Speaking Gym is for practising spoken English out loud. Pick a question, say your answer, change one thing and say it again.', badge: 'In private testing', more: 'See it on every device ↓', for: 'For iPhone, iPad and Mac. Not on the App Store yet.',
    alt: { mac: 'The list of situations on a Mac', ipad: 'The interview units on an iPad', iphone: 'Recording an answer on an iPhone, 21 seconds in' },
    wave: ['First take', 'Second take'], waveP: 'Same question. One thing changed.',
    rows: [
      { wide: 1, k: 'Practise', h: 'You always know<br>how to start.', p: 'Each question comes with a simple structure, and the first words of every step. Keep it on the screen while you speak.', li: ['Bring your own topic, or just start talking', 'Record sound or video', 'Can’t speak right now? Type your answer'], pics: [['question', 'A question with a five-step structure'], ['live', 'Recording, with the structure still in view']] },
      { flip: 1, wide: 1, k: 'Feedback', h: 'One thing to fix.<br>Not twenty.', p: 'Listen to yourself first. Then see what people will remember, the one change that would help most, and what to keep.', li: ['Say it again, and play both takes', 'See if the change worked', 'Your accent is never scored'], pics: [['feedback', 'What people will remember, and one thing to fix'], ['takes', 'The first and second takes, side by side']], note: 'The feedback in these pictures is an example.' },
      { k: 'Role play', h: 'Talk with someone<br>who talks back.', p: 'The AI plays a hiring manager, a landlord, a café owner who already has a supplier. Each has worries of their own, and you have a goal.', li: ['48 people to talk with', 'Speak, or type instead', 'Hear a line again, slowly'], pics: [['roles', 'A list of people to talk with'], ['role', 'A talk with a careful café owner']] },
      { wide: 1, k: 'Situations', h: 'Practise what’s<br>coming up.', p: 'Sixteen situations, each a short course of units with skills, useful phrases and questions.', chips: ['Interviews', 'At work', 'Leading people', 'Customers and small business', 'Startup pitching', 'Selling your product', 'Meeting people', 'Daily life', 'Family and relationships', 'Travel', 'English speaking tests', 'Study and campus', 'Opinions and debate', 'Talks and stories', 'Special occasions', 'On camera and audio'], pics: [['practice', 'The list of situations'], ['unit', 'A unit about mistakes and hard questions']] },
      { k: 'Writing', h: 'Write it down,<br>then tell it aloud.', p: 'Write a story and ask for help with it. The coach shows what to improve first, corrects the English and says why.', li: ['Fix a sentence with one tap', 'Practise the mistakes you really make', 'Tell the story without reading it'], pics: [['text', 'A short story in the writing page'], ['textfb', 'What to improve first, and a corrected sentence']] },
      { k: 'Ideas', h: 'Good ideas,<br>ready to try.', p: '945 short ideas from 101 books, in our own words. Each one ends with something to say right now.', li: ['60 real cases, from Apple to Wangari Maathai', 'Save the ones you like', 'Look through them by book'], pics: [['ideas', 'One idea, with something to try'], ['case', 'A real case: the first iPhone talk']] }],
    nums: [['1,900+', 'practice questions'], ['30', 'ways to organise a talk'], ['48', 'people to role-play with'], ['60', 'real cases']],
    smallK: 'Short practice', smallH: 'Five minutes?<br>Train one thing.', small: [['listen', 'Listen and reply', 'Say it back in your own words'], ['voice', 'Voice training', 'Sounds, stress and pauses'], ['game', 'Speaking games', 'Think fast and speak clearly'], ['slip', 'Common mistakes', '60 to fix, one at a time']],
    prog: { k: 'Progress', h: 'See your<br>days add up.', p: 'Every talk is kept, with its recording and feedback. One sentence is enough to count the day.', li: ['Play an old talk again', 'A whole year of practice days', 'Back up your progress and transcripts to a file'], pics: [['progress', 'Talks and practice days']] },
    lookK: 'Make it yours', lookH: 'Nine looks, light and dark.', lookP: 'Text grows with your system setting, and the menus come in English and Chinese.', looks: [['look1', 'Coral, dark'], ['look2', 'Everforest'], ['look3', 'Catppuccin'], ['look4', 'Dracula, dark']],
    devK: 'Every device', devH: 'The same practice,<br>made for each screen.', devP: 'The same questions, lessons and feedback on iPhone, iPad and Mac. Recordings stay on the device you used. With a free account, your progress is the same on all of them.',
    ipad: { h: 'iPad', p: 'Every situation is in the sidebar, and there is more room to read your feedback.', big: ['feedback', 'Feedback on an iPad'], two: [['live', 'Recording an answer'], ['progress', 'Your talks and practice days']] },
    mac: { h: 'Mac', p: 'A real Mac app. All sixteen situations are in the sidebar, and you can record with the keyboard alone.', big: ['ideas', 'An idea to try, on a Mac'], two: [['typed', 'Feedback on an answer'], ['today', 'Say anything, and check in for the day']] },
    keyK: 'With or without AI', keyH: 'No AI key?<br>You can still practise.', keyP: 'AI feedback uses your own Google Gemini key. Without one, you check yourself step by step.', cols: ['Without a key', 'With your key'], yes: 'Yes', no: 'No', keyRows: [['Record and listen again', 1, 1], ['See your words as text', 'On your device*', 1], ['Pace, pauses and filler words', 1, 1], ['Check yourself, step by step', 1, 1], ['Feedback on what you said', 0, 1], ['Role play and follow-up questions', 0, 1]], keyNote: '* Needs iOS 26, iPadOS 26 or macOS 26. On older systems you can still record and listen.', self: 'The self-check, with time, pace and filler words',
    privK: 'Privacy', privH: 'Yours until<br>you ask the AI.', privP: 'Recordings stay on your device. When you ask for AI feedback or talk with an AI character, the sound and your words go to Google Gemini. The picture of a video is never sent. An account is optional. It keeps your progress, never your recordings.', priv: ['No account needed', 'No ads', 'No tracking'], terms: ['With a free Gemini key, Google may use what you send to improve its products.', 'Read the Gemini API terms'], policy: 'Read the privacy policy',
    qs: [['Can I download it?', 'Not yet. It is in private testing, and there is no date for the App Store.'], ['How much will it cost?', 'That is not decided. Today the AI feedback uses your own Gemini key, and Google may charge you for use.'], ['Which devices does it run on?', 'iPhone and iPad with version 18 or later, and Mac with macOS 15 or later. Turning speech into text on the device needs version 26.'], ['Can I mix in my own language?', 'Yes, with a Gemini key. Words you say in another language are kept, and you learn how to say them in English.'], ['Does it give me a test score?', 'No. You can practise questions like those in English speaking tests, but it does not predict a score.'], ['Can the AI be wrong?', 'Yes. It can mishear a word or miss the point. You can always read your own words and listen again.'], ['How can I get in touch?', `Write to <a href="mailto:${MAIL}?subject=Speaking%20Gym">${MAIL}</a>.`], ['Can I delete my recordings?', 'Yes. Delete one talk, or your whole history, in the app.']],
    endH: 'Say it out loud.', foot: [['The app', [['#features', 'Features'], ['#devices', 'Devices'], ['#ai', 'With or without AI']]], ['Help', [['#questions', 'Questions'], ['privacy/', 'Privacy policy'], ['support/', 'Contact and support']]]], made: 'Made in Auckland by <a href="https://foxnz.github.io/">Mingming Zhang</a>.', legal: 'Pictures show the real app with example talks. Apple, iPhone, iPad and Mac are trademarks of Apple Inc. Google Gemini is a trademark of Google LLC.'
  },
  zh: {
    lang: 'zh-Hans', up: '../', title: 'Speaking Gym', desc: '选一道题，说出你的回答，改一处，再说一次。支持 iPhone、iPad 和 Mac。目前在内部测试，还没有上架 App Store。', skip: '跳到正文',
    nav: [['#features', '功能'], ['#devices', '设备'], ['#privacy', '隐私'], ['#questions', '常见问题']], other: ['English', 'en'],
    h1: '先说一遍，<br>再说得更好。', lead: 'Speaking Gym 帮你开口练英语。选一道题，说出你的回答，改一处，再说一次。', badge: '内部测试中', more: '看看每种设备上的样子 ↓', for: '支持 iPhone、iPad 和 Mac。还没有上架 App Store。',
    alt: { mac: 'Mac 上的场景列表', ipad: 'iPad 上的面试单元', iphone: 'iPhone 正在录音，已经说了 21 秒' },
    wave: ['第一遍', '第二遍'], waveP: '同一道题，只改了一处。',
    rows: [
      { wide: 1, k: '练习', h: '总知道<br>怎么开头。', p: '每道题都有一个简单的框架，每一步都给出开头几个词。说的时候，它一直在屏幕上。', li: ['也可以用自己的话题，或者直接开口说', '录音或录像', '现在不方便说话？可以打字'], pics: [['question', '一道题和它的五步框架'], ['live', '正在录音，框架还在眼前']] },
      { flip: 1, wide: 1, k: '点评', h: '只改一处，<br>不是二十处。', p: '先听听自己。再看别人会记住什么、最值得改的一处，还有哪里要保留。', li: ['再说一次，两遍都能回放', '看看这一处改到了没有', '从不给口音打分'], pics: [['feedback', '别人会记住什么，还有只改这一处'], ['takes', '第一遍和第二遍放在一起']], note: '画面里的点评是示例。' },
      { k: '角色对话', h: '找个会<br>回应你的人。', p: 'AI 可以扮演招聘经理、房东，或者一位已经有供货商的咖啡馆老板。对方有自己的顾虑，你有自己的目标。', li: ['48 位对话角色', '可以说，也可以打字', '没听清的话，慢速再听一遍'], pics: [['roles', '可以对话的人'], ['role', '和谨慎的咖啡馆老板对话']] },
      { wide: 1, k: '场景', h: '快要用到什么，<br>就练什么。', p: '一共十六个场景，每个都是一门小课，分成单元，有技巧、常用说法和题目。', chips: ['面试', '职场沟通', '带团队', '客户与小生意', '创业路演', '销售产品', '社交聊天', '日常生活', '家人与亲密关系', '旅行', '英语口语考试', '学习与校园', '观点与辩论', '演讲和讲故事', '各种场合致辞', '出镜与播客'], pics: [['practice', '场景列表'], ['unit', '“犯错与难答的问题”这一单元']] },
      { k: '写作', h: '先写下来，<br>再讲出来。', p: '写一个故事，请教练帮忙。它会告诉你先改哪里，改好英语，再说明原因。', li: ['点一下就能改好一句', '专门练你真正犯过的错', '不看稿，把故事讲出来'], pics: [['text', '写作页面里的小故事'], ['textfb', '先改哪里，还有改好的句子']] },
      { k: '理论', h: '好方法，<br>马上能试。', p: '945 条小方法，来自 101 本书，用我们自己的话写成。每一条最后都有一件马上能开口做的事。', li: ['60 个真实案例，从苹果到旺加里·马塔伊', '收藏喜欢的', '也可以按书来看'], pics: [['ideas', '一条方法，和马上能试的练习'], ['case', '真实案例：第一代 iPhone 发布会']] }],
    nums: [['1,900+', '道练习题'], ['30', '种演讲框架'], ['48', '位对话角色'], ['60', '个真实案例']],
    smallK: '短练习', smallH: '只有五分钟？<br>就练一样。', small: [['listen', '听力练习', '听完用自己的话复述'], ['voice', '声音训练', '发音、重音和停顿'], ['game', '口语小游戏', '想得快，说得清楚'], ['slip', '常见错误', '一共 60 个，一次改一个']],
    prog: { k: '进步', h: '一天一天，<br>都看得见。', p: '每次练习都会留下来，连同录音和点评。说一句话，也算练了一天。', li: ['随时重听以前的练习', '一整年的打卡记录', '进度和文字稿能存成备份文件'], pics: [['progress', '练习历史和打卡记录']] },
    lookK: '换个样子', lookH: '九种配色，都有浅色和深色。', lookP: '文字跟着系统字号变大，菜单有中文和英文。', looks: [['look1', '珊瑚，深色'], ['look2', 'Everforest'], ['look3', 'Catppuccin'], ['look4', 'Dracula，深色']],
    devK: '每种设备', devH: '同样的练习，<br>为每块屏幕排好。', devP: 'iPhone、iPad 和 Mac 上有同样的题目、课程和点评。录音留在你用的那台设备上。注册一个免费账号，进度在每台设备上都一样。',
    ipad: { h: 'iPad', p: '每个场景都在侧边栏里，点评也有更大的地方慢慢看。', big: ['feedback', 'iPad 上的点评'], two: [['live', '正在录音'], ['progress', '练习历史和打卡记录']] },
    mac: { h: 'Mac', p: '真正的 Mac app。十六个场景都在侧边栏里，只用键盘也能录音。', big: ['ideas', 'Mac 上一条可以马上试的方法'], two: [['typed', '一次回答的点评'], ['today', '想说什么都行，说一段就打卡']] },
    keyK: '有没有 AI 都能练', keyH: '没有 AI 密钥，<br>照样能练。', keyP: 'AI 点评用的是你自己的 Google Gemini 密钥。没有密钥，就一步一步自己检查。', cols: ['没有密钥', '有密钥'], yes: '可以', no: '没有', keyRows: [['录音和回听', 1, 1], ['看到自己说的文字', '在本机完成*', 1], ['语速、停顿和口头禅', 1, 1], ['一步一步自己检查', 1, 1], ['对内容的点评', 0, 1], ['角色对话和追问', 0, 1]], keyNote: '* 需要 iOS 26、iPadOS 26 或 macOS 26。更旧的系统也能录音和回听。', self: '自己检查：时间、语速和口头禅',
    privK: '隐私', privH: '你不找 AI，<br>录音就只在本机。', privP: '录音留在你的设备上。点了获取反馈，或者和 AI 角色对话时，声音和文字会发给 Google Gemini。录像的画面从不发送。账号可有可无，只保存进度，从不保存录音。', priv: ['不注册也能用', '没有广告', '不跟踪你'], terms: ['用免费的 Gemini 密钥时，Google 可能会用你发送的内容改进产品。', '查看 Gemini API 条款（英文）'], policy: '查看隐私政策',
    qs: [['现在能下载吗？', '还不能。目前在内部测试，上架 App Store 的时间还没有定。'], ['要多少钱？', '还没有决定。现在 AI 点评用的是你自己的 Gemini 密钥，Google 可能会收费。'], ['支持哪些设备？', 'iPhone 和 iPad 需要 18 或更新的系统，Mac 需要 macOS 15 或更新的系统。在本机把语音转成文字，需要 26 或更新的系统。'], ['可以夹着中文说吗？', '可以，需要 Gemini 密钥。中文那几个词会照原样写下来，再教你用英文怎么说。'], ['会给考试分数吗？', '不会。可以练口语考试那类题目，但不预测分数。'], ['AI 会出错吗？', '会。它可能听错词，也可能没抓住重点。你随时可以看自己的文字稿，再听一遍。'], ['怎么联系你？', `写信到 <a href="mailto:${MAIL}?subject=Speaking%20Gym">${MAIL}</a>。`], ['录音能删掉吗？', '能。在 app 里可以删掉某一次练习，也可以清空全部记录。']],
    endH: '开口说吧。', foot: [['应用', [['#features', '功能'], ['#devices', '设备'], ['#ai', '有没有 AI 都能练']]], ['帮助', [['#questions', '常见问题'], ['privacy/', '隐私政策'], ['support/', '联系和支持']]]], made: '由 <a href="https://foxnz.github.io/">Mingming Zhang</a> 在奥克兰制作。', legal: '画面来自真实的 app，里面的练习是示例。Apple、iPhone、iPad 和 Mac 是 Apple Inc. 的商标，Google Gemini 是 Google LLC 的商标。'
  }
};
const esc = s => s.replace(/<br>/g, ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Two takes: the first stops and starts, the second flows.
const TAKES = [[14, 30, 48, 22, 6, 6, 6, 38, 60, 34, 12, 6, 6, 26, 18, 6, 6, 6, 44, 70, 40, 16, 6, 24, 12, 6], [24, 44, 66, 82, 58, 40, 62, 88, 70, 46, 30, 52, 76, 96, 74, 50, 36, 60, 84, 64, 42, 56, 78, 54, 34, 18]];
const wave = w => `<div class="wrap wave">${TAKES.map((a, k) => `<div class="tk t${k}"><b>${w.wave[k]}</b><span aria-hidden="true">${a.map((h, i) => `<i style="--h:${h}%;--i:${i + k * 26}"></i>`).join('')}</span></div>`).join('')}<p>${w.waveP}</p></div>`;
// The frame of every page. at: '' for the front page, or the folder of a page below it. up: the way back to the site's root.
const shell = (l, w, at, title, desc, main) => { const up = w.up + (at ? '../' : ''), home = at ? '../' : '', there = l === 'en' ? up + 'zh/' + at : up + at, url = x => SITE + (x === 'zh' ? '/zh/' : '/') + at;
  return `<!doctype html>
<html lang="${w.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icon-180.png">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">${SITE ? `
<link rel="canonical" href="${url(l)}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="zh-Hans" href="${url('zh')}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}/icon-180.png">` : ''}
<link rel="stylesheet" href="${up}style.css">
${l === 'en' ? `<script>try{if(localStorage.getItem('gym-lang')==='zh')location.replace('${there}'+location.hash)}catch(e){}</script>\n` : ''}</head>
<body>
<a class="skip" href="#main">${w.skip}</a>
<header><nav class="wrap"><a class="brand" href="${home || '#main'}"><img src="${up}icon.svg" width="32" height="32" alt="">Speaking Gym</a>${w.nav.map(([h, n]) => `<a class="jump" href="${home + h}">${n}</a>`).join('')}<a class="lang" href="${there || './'}" lang="${w.other[1]}" hreflang="${w.other[1]}" onclick="try{localStorage.setItem('gym-lang','${l === 'en' ? 'zh' : 'en'}')}catch(e){}">${w.other[0]}</a></nav></header>
<main id="main">
${main}
</main>
<footer><div class="wrap"><div><p class="brand"><img src="${up}icon.svg" width="28" height="28" alt="">Speaking Gym</p><p>${w.made}</p></div>${w.foot.map(([h, a]) => `<div><h3>${h}</h3><ul>${a.map(([u, n]) => `<li><a href="${home + u}">${n}</a></li>`).join('')}</ul></div>`).join('')}<p class="legal">${w.legal}</p></div></footer>
</body>
</html>
`; };
const front = (l, w) => {
  const img = (n, alt, W, H, first) => `<img src="${w.up}media/${n}-${l}.webp" width="${W}" height="${H}" alt="${esc(alt)}"${first ? '' : ' loading="lazy"'}>`;
  const iphone = (n, alt, f) => `<div class="iphone">${img('iphone-' + n, alt, 640, 1392, f)}</div>`, ipad = (n, alt, f) => `<div class="ipad">${img('ipad-' + n, alt, 1360, 888, f)}</div>`, mac = (n, alt, f) => `<div class="mac">${img('mac-' + n, alt, 1600, 1031, f)}</div>`;
  const tile = r => `<div class="tile ${r.wide ? 'wide' : 'half'}${r.flip ? ' flip' : ''}"><div class="text"><span class="kicker">${r.k}</span><h2>${r.h}</h2><p>${r.p}</p>${r.wide && r.li ? `<ul>${r.li.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${r.chips ? `<ul class="chips">${r.chips.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${r.note ? `<p class="small">${r.note}</p>` : ''}</div><div class="pics${r.pics.length > 1 ? '' : ' one'}">${r.pics.map(p => iphone(...p)).join('')}</div></div>`;
  const strip = (a, cls) => `<div class="strip ${cls}">${a.map(([n, h, p]) => `<figure><div class="${cls === 'looks' ? 'full' : 'cut'}">${iphone(n, h)}</div><figcaption><b>${h}</b>${p || ''}</figcaption></figure>`).join('')}</div>`;
  const badge = `<span class="store">${w.badge}</span>`, cell = c => c === 1 ? `<td class="yes">${w.yes}</td>` : c === 0 ? `<td>${w.no}</td>` : `<td class="yes">${c}</td>`;
  const dev = (d, f) => `<div class="wrap"><div class="dev"><div class="head"><h3>${d.h}</h3><p>${d.p}</p></div><div class="big">${f(...d.big)}</div><div class="duo">${d.two.map(x => `<figure>${f(...x)}<figcaption>${x[1]}</figcaption></figure>`).join('')}</div></div></div>`;
  return shell(l, w, '', w.title, w.desc, `<div class="hero wrap"><h1>${w.h1}</h1><p class="lead">${w.lead}</p><div class="cta">${badge}<a class="more" href="#devices">${w.more}</a></div><p class="for">${w.for}</p>
<div class="lineup">${mac('practice', w.alt.mac, 1)}${ipad('scene', w.alt.ipad, 1)}${iphone('live', w.alt.iphone, 1)}</div></div>
${wave(w)}
<div class="wrap tiles" id="features">${[0, 1, 2, 4, 3, 5].map(i => w.rows[i]).concat(w.prog).map(tile).join('\n')}</div>
<div class="wrap"><dl class="nums">${w.nums.map(([n, x]) => `<div><dt>${x}</dt><dd>${n}</dd></div>`).join('')}</dl></div>
<section><div class="wrap center"><span class="kicker">${w.smallK}</span><h2>${w.smallH}</h2>${strip(w.small, '')}</div></section>
<section><div class="wrap center"><span class="kicker">${w.lookK}</span><h2>${w.lookH}</h2><p class="lede">${w.lookP}</p>${strip(w.looks, 'looks')}</div></section>
<section id="devices"><div class="wrap center"><span class="kicker">${w.devK}</span><h2>${w.devH}</h2><p class="lede">${w.devP}</p></div><div style="height:28px"></div>${dev(w.ipad, ipad)}${dev(w.mac, mac)}</section>
<section id="ai"><div class="wrap pair"><div class="text"><span class="kicker">${w.keyK}</span><h2>${w.keyH}</h2><p>${w.keyP}</p><table><thead><tr><td></td>${w.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${w.keyRows.map(([h, ...c]) => `<tr><th scope="row">${h}</th>${c.map(cell).join('')}</tr>`).join('')}</tbody></table><p class="small">${w.keyNote}</p></div>${iphone('self', w.self)}</div></section>
<section><div class="wrap pair top"><div class="text" id="privacy"><span class="kicker">${w.privK}</span><h2>${w.privH}</h2><p>${w.privP}</p><ul>${w.priv.map(x => `<li>${x}</li>`).join('')}</ul><p class="small">${w.terms[0]} <a href="https://ai.google.dev/gemini-api/terms">${w.terms[1]}</a></p><p><a class="more" href="privacy/">${w.policy}</a></p></div><div class="qs" id="questions">${w.qs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="end"><div class="wrap center"><img src="${w.up}icon.svg" width="80" height="80" alt=""><h2>${w.endH}</h2><div class="cta">${badge}</div></div></section>`);
};
const plain = s => s.replace(/<[^>]+>/g, '');
const doc = (l, w, at, d) => shell(l, w, at + '/', `Speaking Gym · ${d.title}`, plain(d.lead), `<article class="wrap doc"><h1>${d.title}</h1><p class="lead">${d.lead}</p>${d.date ? `<p class="for">${d.date}</p>` : ''}${d.mail ? `<p><a class="store" href="mailto:${d.mail}?subject=Speaking%20Gym">${d.mail}</a></p>` : ''}
${d.parts.map(([h, b]) => `<h2>${h}</h2>${b}`).join('\n')}</article>`);
for (const [l, w] of Object.entries(W)) { const dir = l === 'en' ? '' : l + '/', html = front(l, w);
  for (const [, f] of html.matchAll(/src="(?:\.\.\/)?(media\/[^"]+)"/g)) await access(f);
  for (const [at, h] of [['', html], ...Object.entries(DOCS[l]).map(([at, d]) => [at + '/', doc(l, w, at, d)])]) { await mkdir('./' + dir + at, { recursive: true }); await writeFile(dir + at + 'index.html', h); } }
