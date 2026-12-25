// The words of the Privacy and Support pages. They must say what the app does today; change them in the same go as the app.
export const MAIL = 'itsmingmingzhang@gmail.com'; // the address already public on foxnz.github.io
const mail = t => `<a href="mailto:${MAIL}?subject=Speaking%20Gym">${t}</a>`, out = (u, t) => `<a href="${u}">${t}</a>`;
const TERMS = 'https://ai.google.dev/gemini-api/terms', GOOGLE = 'https://policies.google.com/privacy', GITHUB = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';
export const DOCS = {
  en: {
    privacy: {
      title: 'Privacy', date: 'Last updated 25 December 2026', lead: 'Speaking Gym has no account, no ads, no analytics and no tracking. Your practice stays on your device until you ask the AI for help.',
      parts: [
        ['What stays on your device', '<p>Your recordings, videos, transcripts, feedback, writing, practice days and settings. I can’t see any of it. If you back up your device, your backup may include it.</p>'],
        ['What goes to Google when you use the AI', `<p>The AI coach is Google Gemini, and it works only if you add your own Gemini key. The app then sends what is needed straight to Google. Nothing passes through a server of mine.</p><ul><li>For feedback on a talk: the sound, your words, and the question you answered.</li><li>For role play: the talk so far, and the sound of your replies.</li><li>For help with writing: your text.</li></ul><p>The picture of a video is never sent. With a free Gemini key, Google may use what you send to improve its products, and people at Google may read it, so leave out names and private details. Read ${out(TERMS, 'the Gemini API terms')} and ${out(GOOGLE, 'Google’s privacy policy')}.</p>`],
        ['Without a Gemini key', '<p>Nothing is sent. Your device turns speech into text by itself, using Apple’s speech recognition. The first time, it may download a language file from Apple.</p>'],
        ['Microphone and camera', '<p>They are used only while you record. The app asks first, and you can switch them off in your device’s settings.</p>'],
        ['Your Gemini key', '<p>It is kept in the keychain on that device, and is sent only to Google.</p>'],
        ['Your own server', '<p>In Settings you can fill in the address of a Speaking Gym server that you or someone you know runs. AI requests then go through that server instead. If you use desk mates there, it keeps your nickname, your practice days and how many talks you did, never what you said. This is empty unless you fill it in.</p>'],
        ['Deleting your data', '<p>Delete one talk or your whole history in the app. Deleting the app deletes the rest on that device. Backup files you saved yourself are yours to delete.</p>'],
        ['Crash reports', '<p>If you chose to share analytics with app developers in your device’s settings, Apple may send me crash reports. During testing, TestFlight also sends me crash reports and the feedback you write there. They don’t contain your recordings.</p>'],
        ['This website', `<p>It sets no cookies and has no analytics. It is hosted on GitHub Pages, and GitHub may keep its usual server logs, including your IP address. See ${out(GITHUB, 'GitHub’s privacy statement')}.</p>`],
        ['Age', '<p>Google’s terms allow the Gemini API only for people aged 18 or over, so please don’t add a key if you are younger. Without a key, the app sends nothing from anyone.</p>'],
        ['Questions', `<p>${mail('Write to me')} at ${MAIL}. I’m Mingming Zhang, an independent developer in Auckland, New Zealand. If this policy changes, the new version and its date will be on this page.</p>`]]
    },
    support: {
      title: 'Support', lead: 'Something not working, or an idea? Write to me. Please say which device you use, what you tapped and what happened.', mail: MAIL,
      parts: [
        ['The microphone doesn’t work', '<p>On iPhone and iPad, open Settings, then Apps, Speaking Gym, and turn on Microphone. On a Mac, open System Settings, then Privacy & Security, Microphone.</p>'],
        ['I recorded, but there is no text', '<p>Turning speech into text on the device needs iOS 26, iPadOS 26 or macOS 26. On an older system, add a Gemini key, or just listen to yourself.</p>'],
        ['How do I get AI feedback?', '<p>Open Settings in the app and add a Gemini key from Google AI Studio. Please read what is sent on the <a href="../privacy/">privacy page</a> first.</p>'],
        ['The AI says it is busy', '<p>A free Gemini key has a daily limit. Your recording is safe, so ask for the feedback again later.</p>'],
        ['How do I move to another device?', '<p>In Settings, save a backup and restore it on the other device. It holds your progress, transcripts and feedback, but not the recordings.</p>'],
        ['How do I delete everything?', '<p>Clear your history in the app, or delete the app. Everything kept on that device goes with it.</p>']]
    }
  },
  zh: {
    privacy: {
      title: '隐私政策', date: '2026 年 12 月 25 日更新', lead: 'Speaking Gym 没有账号，没有广告，没有统计，也不跟踪你。你不找 AI 帮忙，练习就只在你的设备上。',
      parts: [
        ['留在你设备上的内容', '<p>录音、录像、文字稿、点评、写作、打卡记录和设置。这些我都看不到。如果你备份了设备，备份里可能会有这些内容。</p>'],
        ['用 AI 时会发给 Google 的内容', `<p>AI 教练用的是 Google Gemini，你加入自己的 Gemini 密钥以后才能用。app 会把需要的内容直接发给 Google，不经过我的服务器。</p><ul><li>要点评时：声音、你说的文字，还有你回答的题目。</li><li>角色对话时：已经说过的内容，和你回答的声音。</li><li>写作求助时：你写的文字。</li></ul><p>录像的画面从不发送。用免费的 Gemini 密钥时，Google 可能会用你发送的内容改进产品，也可能有人工查看，所以请不要说真实姓名和私人信息。可以看 ${out(TERMS, 'Gemini API 条款')} 和 ${out(GOOGLE, 'Google 隐私政策')}。</p>`],
        ['没有 Gemini 密钥时', '<p>什么都不会发出去。你的设备用苹果的语音识别，自己把声音转成文字。第一次用时，可能要从苹果下载一个语言文件。</p>'],
        ['麦克风和摄像头', '<p>只在你录的时候使用。app 会先问你，你也可以随时在设备的设置里关掉。</p>'],
        ['你的 Gemini 密钥', '<p>存在这台设备的钥匙串里，只会发给 Google。</p>'],
        ['自己的服务器', '<p>你可以在“设置”里填一个 Speaking Gym 服务器的地址，由你或你认识的人运行。填了以后，AI 请求改由那台服务器转发。如果你在那里用“同桌”，它会存你的昵称、打卡日期和练习次数，从不存你说的内容。你不填，就没有这一项。</p>'],
        ['删除数据', '<p>在 app 里可以删掉某一次练习，也可以清空全部记录。删掉 app，这台设备上其余的数据也会一起删除。你自己存的备份文件，由你自己删除。</p>'],
        ['崩溃报告', '<p>如果你在设备设置里选择了与 app 开发者共享分析数据，苹果可能会把崩溃报告发给我。测试期间，TestFlight 也会把崩溃报告和你在那里写的反馈发给我。里面没有你的录音。</p>'],
        ['这个网站', `<p>不用 cookie，也没有统计。网站放在 GitHub Pages 上，GitHub 可能会保留常规的服务器日志，包括你的 IP 地址。可以看 ${out(GITHUB, 'GitHub 隐私声明')}。</p>`],
        ['年龄', '<p>Google 的条款规定，Gemini API 只给 18 岁及以上的人用。未满 18 岁，请不要加入密钥。没有密钥时，app 不会发送任何人的内容。</p>'],
        ['有问题', `<p>${mail('写信给我')}：${MAIL}。我是 Mingming Zhang，新西兰奥克兰的独立开发者。如果这份政策有变化，新的版本和日期会写在这一页。</p>`]]
    },
    support: {
      title: '支持', lead: '哪里不好用，或者有想法？写信给我。请告诉我你用的设备、点了什么、发生了什么。', mail: MAIL,
      parts: [
        ['麦克风用不了', '<p>在 iPhone 和 iPad 上，打开“设置”，进入 App 里的 Speaking Gym，打开“麦克风”。在 Mac 上，打开“系统设置”，进入“隐私与安全性”里的“麦克风”。</p>'],
        ['录好了，但是没有文字', '<p>在本机把语音转成文字，需要 iOS 26、iPadOS 26 或 macOS 26。更旧的系统可以加入 Gemini 密钥，或者直接回听。</p>'],
        ['怎么得到 AI 点评？', '<p>在 app 的“设置”里，加入从 Google AI Studio 拿到的 Gemini 密钥。加入之前，请先看<a href="../privacy/">隐私政策</a>里会发送什么。</p>'],
        ['AI 说现在很忙', '<p>免费的 Gemini 密钥每天有次数限制。你的录音还在，过一会儿再获取反馈就行。</p>'],
        ['怎么换到另一台设备？', '<p>在“设置”里存一份备份，再到另一台设备上恢复。备份里有进度、文字稿和点评，没有录音。</p>'],
        ['怎么删除所有内容？', '<p>在 app 里清空全部记录，或者删掉 app。存在这台设备上的内容会一起删除。</p>']]
    }
  }
};
