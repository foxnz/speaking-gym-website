// Makes index.html (English) and zh/index.html (Chinese) from the words below: node build.mjs
// Write only what the app can do today. The counts come from the app's own content files.
import { writeFile, mkdir } from 'node:fs/promises';
const SITE = ''; // the public address, such as https://example.com, once there is one. It turns on the canonical, language and sharing links.
const W = {
  en: {
    lang: 'en', up: '', title: 'Speaking Gym: practise speaking English out loud', desc: 'Pick a question, say your answer out loud, change one thing and say it again. For iPhone, iPad and Mac. In private testing, not on the App Store yet.',
    nav: [['#how', 'How it works'], ['#practise', 'What you can practise'], ['#private', 'Your recordings'], ['#questions', 'Questions']], other: ['zh/index.html', '中文', 'zh-Hans'], skip: 'Skip to the page',
    h1: 'Practise speaking English out loud', lead: 'Pick a question, say your answer, change one thing and say it again. For interviews, meetings, speeches and everyday talk.', status: 'In private testing on iPhone, iPad and Mac. Not on the App\u00a0Store yet.', see: 'See how it works',
    shotLive: 'Speaking Gym while recording: the question, the five steps of an answer and the sound of the voice, 23 seconds in',
    howH: 'One practice takes a few minutes', how: [
      ['question', 'Pick a question', 'A simple structure stays on the screen, with the first words of each step. You can also bring your own topic, or just start talking.', 'A practice question with the STARL structure and a button to start speaking'],
      ['feedback', 'Get one thing to fix', 'Listen to yourself first. Then see what people will remember, the one change that would help most, and what to keep.', 'Example feedback: what people will remember, one thing to fix and what to keep'],
      ['role', 'Or talk with someone', 'The AI plays the other person, such as a careful café owner. You ask, listen and answer until you reach your goal.', 'A role play with a café owner, with a goal at the top']],
    howNote: 'These are real screens from the app. The talks and answers in them are examples.',
    pracH: 'Practise what is coming up', pracP: 'Sixteen situations, each with its own questions, useful phrases and skills.', sits: ['Interviews', 'At work', 'Leading people', 'Customers and small business', 'Startup pitching', 'Selling your product', 'Meeting people', 'Daily life', 'Family and relationships', 'Travel', 'English speaking tests', 'Study and campus', 'Opinions and debate', 'Talks and stories', 'Special occasions', 'On camera and audio'],
    nums: [['1,900+', 'practice questions'], ['30', 'ways to organise a talk'], ['48', 'people to role-play with'], ['60', 'real cases to learn from']], more: 'There is also listening practice, voice training, short speaking games, 60 common mistakes and a place to write.',
    keyH: 'It works with or without an AI key', keyP: 'AI feedback uses your own Google Gemini key. Without one, you can still do a whole practice.', cols: ['', 'Without a key', 'With your Gemini key'], rows: [['Record and listen again', 'Yes', 'Yes'], ['See your words as text', 'Yes, on your device*', 'Yes'], ['Pace, pauses and filler words', 'Yes', 'Yes'], ['Check yourself, step by step', 'Yes', 'Yes'], ['Feedback on what you said', 'No', 'Yes'], ['Role play and follow-up questions', 'No', 'Yes']], keyNote: '* Needs iOS 26, iPadOS 26 or macOS 26. On older systems you can still record and listen.', shotSelf: 'The self-check: time, pace, filler words and each step of the structure',
    privH: 'Your recordings stay on your device until you ask the AI', privP: 'You can record, listen and delete without sending anything.', priv: [['No account', 'There is nothing to sign up for. The app has no ads and no tracking.'], ['You decide what is sent', 'When you ask for AI feedback or talk with an AI character, the sound and your words go to Google Gemini. Without a key, they stay on your device. The picture of a video is never sent, only its sound.'], ['A free key has a catch', 'With a free Gemini key, Google may use what you send to improve its products. Google’s terms say how.'], ['Delete it any time', 'Delete one talk, or your whole history, in the app. Your progress and transcripts can be saved to a backup file.']], terms: 'Read the Gemini API terms',
    forH: 'Made for learners', fors: [['Your accent is never scored', 'Feedback is about your message. The AI is told not to judge an accent or a stammer.'], ['Mix in your own language', 'With a Gemini key, words you say in another language are kept, and you learn how to say them in English.'], ['English or Chinese', 'Menus and explanations come in both. You always practise in English.'], ['Easier to read and reach', 'Text grows with your system setting. You can type instead of speaking, and record with the keyboard alone.']],
    qH: 'Questions', qs: [['Can I download it?', 'Not yet. It is in private testing, and there is no date for the App Store.'], ['How much will it cost?', 'That is not decided. Today the AI feedback uses your own Gemini key, and Google may charge you for use.'], ['Which devices does it run on?', 'iPhone and iPad with version 18 or later, and Mac with macOS 15 or later. Turning speech into text on the device needs version 26.'], ['Does it give me a test score?', 'No. You can practise questions like those in English speaking tests, but it does not predict a score.'], ['Can the AI be wrong?', 'Yes. It can mishear a word or miss the point. You can always read your own words and listen again.']],
    foot: 'Speaking Gym is in private testing.', top: 'Back to top'
  },
  zh: {
    lang: 'zh-Hans', up: '../', title: 'Speaking Gym：开口练英语', desc: '选一道题，开口回答，改一处，再说一次。支持 iPhone、iPad 和 Mac。目前在内部测试，还没有上架 App Store。',
    nav: [['#how', '怎么练'], ['#practise', '练什么'], ['#private', '你的录音'], ['#questions', '常见问题']], other: ['../index.html', 'English', 'en'], skip: '跳到正文',
    h1: '练英语，<br>就要说出口', lead: '选一道题，说出你的回答，改一处，再说一次。面试、开会、致辞和日常聊天都能练。', status: '正在 iPhone、iPad 和 Mac 上内部测试，还没有上架 App\u00a0Store。', see: '看看怎么练',
    shotLive: 'Speaking Gym 正在录音：题目、回答的五个步骤和声音的波形，已经说了 23 秒',
    howH: '练一次只要几分钟', how: [
      ['question', '选一道题', '屏幕上有简单的框架，每一步都给出开头几个词。也可以用自己的话题，或者直接开口说。', '一道练习题，配有 STARL 框架和开始说的按钮'],
      ['feedback', '只改一处', '先听听自己。再看别人会记住什么、最值得改的一处，还有哪里要保留。', '示例点评：别人会记住什么、只改这一处、保留这一处'],
      ['role', '也可以找人对话', 'AI 扮演对方，比如一位谨慎的咖啡馆老板。你来提问、倾听、回答，直到达成目标。', '和咖啡馆老板的角色对话，最上面写着目标']],
    howNote: '画面都来自真实的 app，里面的内容是示例。',
    pracH: '快要用到什么，就练什么', pracP: '一共十六个场景，每个都有自己的题目、常用说法和技巧。', sits: ['面试', '职场沟通', '带团队', '客户与小生意', '创业路演', '销售产品', '社交聊天', '日常生活', '家人与亲密关系', '旅行', '英语口语考试', '学习与校园', '观点与辩论', '演讲和讲故事', '各种场合致辞', '出镜与播客'],
    nums: [['1,900+', '道练习题'], ['30', '种演讲框架'], ['48', '位对话角色'], ['60', '个真实案例']], more: '还有听力练习、声音训练、口语小游戏、60 个常见错误和写作。',
    keyH: '有没有 AI 密钥都能练', keyP: 'AI 点评用的是你自己的 Google Gemini 密钥。没有密钥，也能完整练一次。', cols: ['', '没有密钥', '有 Gemini 密钥'], rows: [['录音和回听', '可以', '可以'], ['看到自己说的文字', '可以，在本机完成*', '可以'], ['语速、停顿和口头禅', '可以', '可以'], ['一步一步自己检查', '可以', '可以'], ['对内容的点评', '没有', '可以'], ['角色对话和追问', '没有', '可以']], keyNote: '* 需要 iOS 26、iPadOS 26 或 macOS 26。更旧的系统也能录音和回听。', shotSelf: '自己检查的页面：时间、语速、口头禅和框架的每一步',
    privH: '你不找 AI，录音就只在本机', privP: '录音、回听和删除，都不需要发送任何东西。', priv: [['不用注册', '没有账号，没有广告，也不跟踪你。'], ['发不发由你决定', '点了获取反馈，或者和 AI 角色对话时，声音和文字会发给 Google Gemini。没有密钥时，都留在本机。录像的画面从不发送，只用声音。'], ['免费密钥要留意', '用免费的 Gemini 密钥时，Google 可能会用你发送的内容改进产品，详情见 Google 的条款。'], ['随时可以删除', '可以删掉某一次练习，也可以清空全部记录。进度和文字稿能存成备份文件。']], terms: '查看 Gemini API 条款（英文）',
    forH: '为学英语的人而做', fors: [['从不给口音打分', '点评看的是你想说的内容。我们要求 AI 不评价口音和口吃。'], ['夹着中文说也行', '有 Gemini 密钥时，中文那几个词会照原样写下来，再教你用英文怎么说。'], ['中文或英文界面', '菜单和讲解有两种语言，练习始终用英语。'], ['看得清，够得着', '文字跟着系统字号变大。可以用打字代替说话，只用键盘也能录音。']],
    qH: '常见问题', qs: [['现在能下载吗？', '还不能。目前在内部测试，上架 App Store 的时间还没有定。'], ['要多少钱？', '还没有决定。现在 AI 点评用的是你自己的 Gemini 密钥，Google 可能会收费。'], ['支持哪些设备？', 'iPhone 和 iPad 需要 18 或更新的系统，Mac 需要 macOS 15 或更新的系统。在本机把语音转成文字，需要 26 或更新的系统。'], ['会给考试分数吗？', '不会。可以练口语考试那类题目，但不预测分数。'], ['AI 会出错吗？', '会。它可能听错词，也可能没抓住重点。你随时可以看自己的文字稿，再听一遍。']],
    foot: 'Speaking Gym 正在内部测试。', top: '回到顶部'
  }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const bars = [16, 28, 46, 34, 62, 80, 54, 92, 70, 100, 76, 58, 88, 64, 40, 72, 50, 30, 44, 22].map((h, i) => `<i style="--h:${h}%;--d:${(i * 37) % 20}"></i>`).join('');
const phone = (l, w, name, alt, first) => `<div class="phone"><img src="${w.up}shots/${l}-${name}.webp" width="780" height="1580" alt="${esc(alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`;
const page = (l, w) => `<!doctype html>
<html lang="${w.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${w.title}</title>
<meta name="description" content="${esc(w.desc)}">
<link rel="icon" href="${w.up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${w.up}icon-180.png">
<meta name="theme-color" content="#d93a24">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(w.title)}">
<meta property="og:description" content="${esc(w.desc)}">${SITE ? `
<link rel="canonical" href="${SITE}/${l === 'zh' ? 'zh/' : ''}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="zh-Hans" href="${SITE}/zh/">
<meta property="og:url" content="${SITE}/${l === 'zh' ? 'zh/' : ''}">
<meta property="og:image" content="${SITE}/icon-180.png">` : ''}
<link rel="stylesheet" href="${w.up}style.css">
</head>
<body id="top">
<a class="skip" href="#how">${w.skip}</a>
<header class="hero">
<nav class="band"><a class="brand" href="#top"><img src="${w.up}icon.svg" width="34" height="34" alt="">Speaking Gym</a><div class="links">${w.nav.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</div><a class="lang" href="${w.other[0]}" lang="${w.other[2]}" hreflang="${w.other[2]}">${w.other[1]}</a></nav>
<div class="sound" aria-hidden="true">${bars}</div>
<div class="band stage"><div class="say"><h1>${w.h1}</h1><p class="lead">${w.lead}</p><p class="status">${w.status}</p><a class="go" href="#how">${w.see}</a></div>${phone(l, w, 'live', w.shotLive, 1)}</div>
</header>
<main>
<section class="band" id="how"><h2>${w.howH}</h2><ol class="how">${w.how.map(([n, h, p, alt]) => `<li>${phone(l, w, n, alt)}<h3>${h}</h3><p>${p}</p></li>`).join('')}</ol><p class="note">${w.howNote}</p></section>
<section class="band ink" id="practise"><h2>${w.pracH}</h2><p class="sub">${w.pracP}</p><ul class="sits">${w.sits.map(x => `<li>${x}</li>`).join('')}</ul><dl class="nums">${w.nums.map(([n, x]) => `<div><dt>${x}</dt><dd>${n}</dd></div>`).join('')}</dl><p class="sub">${w.more}</p></section>
<section class="band key"><div><h2>${w.keyH}</h2><p class="sub">${w.keyP}</p><table><thead><tr>${w.cols.map((c, i) => i ? `<th scope="col">${c}</th>` : '<td></td>').join('')}</tr></thead><tbody>${w.rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td class="${c === w.rows[4][1] ? 'no' : 'yes'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="note">${w.keyNote}</p></div>${phone(l, w, 'self', w.shotSelf)}</section>
<section class="band soft" id="private"><h2>${w.privH}</h2><p class="sub">${w.privP}</p><div class="four">${w.priv.map(([h, p], i) => `<div><h3>${h}</h3><p>${p}${i === 2 ? ` <a href="https://ai.google.dev/gemini-api/terms">${w.terms}</a>` : ''}</p></div>`).join('')}</div></section>
<section class="band"><h2>${w.forH}</h2><div class="four">${w.fors.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="band soft" id="questions"><h2>${w.qH}</h2><div class="qs">${w.qs.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
</main>
<footer class="band"><p>${w.foot}</p><p><a href="${w.other[0]}" lang="${w.other[2]}" hreflang="${w.other[2]}">${w.other[1]}</a> <a href="#top">${w.top}</a></p></footer>
</body>
</html>
`;
await mkdir('zh', { recursive: true }); for (const [l, w] of Object.entries(W)) await writeFile(l === 'en' ? 'index.html' : l + '/index.html', page(l, w));
