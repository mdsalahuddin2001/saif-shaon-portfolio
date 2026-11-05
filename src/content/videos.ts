// Saif's client-supplied YouTube videos (content.txt, 2026-11-05). Titles, channels, upload dates and lengths
// come from YouTube's public oEmbed + watch-page data, fetched 2026-11-05. Used for cards, labels and VideoObject JSON-LD.
export type VideoMeta = { title: string; channel: string; channelUrl: string; uploadDate: string; seconds: number; vertical?: boolean };

export const videos = {
  "NwSDxO0_XaQ": { title: "আপনার সন্তানের মস্তিষ্কের বিকাশকে দ্রুততর ও কার্যকর করতে চান 🧠? Smart Parenting Tips", channel: "Baap ka Beta - বাপকা বেটা", channelUrl: "https://www.youtube.com/@baapkabeta", uploadDate: "2025-02-03T01:09:36-08:00", seconds: 217 },
  "I3KaSmeSxXk": { title: "নেতৃত্বের নতুন দিগন্তের শুরু। Haileybury Bhaluka । Best British Boarding School in Bangladesh", channel: "Baap ka Beta - বাপকা বেটা", channelUrl: "https://www.youtube.com/@baapkabeta", uploadDate: "2025-03-25T20:32:10-07:00", seconds: 392 },
  "xQJ2Mdqwsk8": { title: "AC কীভাবে কাজ করে? বিদ্যুৎ সাশ্রয়ী এসি। ওয়ালটনের স্মার্ট ফিচার", channel: "Baap ka Beta - বাপকা বেটা", channelUrl: "https://www.youtube.com/@baapkabeta", uploadDate: "2025-05-05T00:37:48-07:00", seconds: 564 },
  "EyIS8kbRfD4": { title: "ট্রাভেল, শপিং, রিওয়ার্ড – সব এক কার্ডে! | Green Platinum Card", channel: "Baap ka Beta - বাপকা বেটা", channelUrl: "https://www.youtube.com/@baapkabeta", uploadDate: "2025-09-25T21:30:34-07:00", seconds: 226 },
  "BEXOJlnG4iM": { title: "Even my BMW never got me this excited", channel: "Salmon ThePutimaas", channelUrl: "https://www.youtube.com/@SalmonThePutimaas", uploadDate: "2026-08-10T09:50:46-07:00", seconds: 177 },
  "sAR5Ho1YwgQ": { title: "12 Secret Weapons for Successful People 🔥 | 12 Things Successful People Do Differently | Ayman Sadiq", channel: "Ayman Sadiq", channelUrl: "https://www.youtube.com/@AymanSadiq", uploadDate: "2023-11-03T09:12:26-07:00", seconds: 816 },
  "oq9YVV2-IiQ": { title: "পানির মত সহজ করে Articles শিখালাম 😇", channel: "Munzereen Shahid", channelUrl: "https://www.youtube.com/@MunzereenShahid", uploadDate: "2023-11-24T07:07:35-08:00", seconds: 389 },
  "5pqj1XjOX0E": { title: "ইংরেজিতে চিন্তা করার ৬টি উপায় 💡 | Munzereen Shahid", channel: "Munzereen Shahid", channelUrl: "https://www.youtube.com/@MunzereenShahid", uploadDate: "2024-02-06T04:54:02-08:00", seconds: 431 },
  "Uu_aY6ubmHs": { title: "লিলিপুট ফারহান আসলে আর্জেন্টিনার কত বড় ফ্যান?", channel: "Neyon & on", channelUrl: "https://www.youtube.com/@Neyonon", uploadDate: "2023-08-16T08:00:07-07:00", seconds: 748 },
  "bwZjNG7Cf1U": { title: "(Clients Work) Nazmul Amin Video Editing & Motion Graphics Course", channel: "Saif Shaon", channelUrl: "https://www.youtube.com/@saifshaon", uploadDate: "2024-11-13T01:16:09-08:00", seconds: 224 },
  "EnP5ux2Hf9k": { title: "টাকা সম্পর্কে যত ভুল ধারণা - কেন টাকার দাম নাই?", channel: "2 Cents Podcast", channelUrl: "https://www.youtube.com/@2centspodcastofficial", uploadDate: "2024-04-15T08:00:10-07:00", seconds: 5571 },
  "EOHw1uKNy4o": { title: "১৯ বছরে মাসে ৪০ লাখ টাকার গার্মেন্টস এর ব্যবসা!", channel: "2 Cents Podcast", channelUrl: "https://www.youtube.com/@2centspodcastofficial", uploadDate: "2024-04-04T02:40:02-07:00", seconds: 3661 },
  "pQMMC-tJ8oY": { title: "Introduction", channel: "Saif Shaon", channelUrl: "https://www.youtube.com/@saifshaon", uploadDate: "2026-10-17T13:23:38-07:00", seconds: 13, vertical: true },
  "C765WOwOMU0": { title: "পাচ লক্ষ স্যালারীতেও পাওয়া যাবেনা শাওন কে ! Branding Bangladesh I Episode:87 I RJ Kebria I", channel: "Studio of Creative Arts Ltd", channelUrl: "https://www.youtube.com/@socabd", uploadDate: "2026-02-02T04:12:37-08:00", seconds: 3145 },
  "s6zoc4pZmHE": { title: "ভাইরাল ভিডিওগুলোর পেছনের মানুষ | Podcast with Celebrity Video Editor", channel: "Victor", channelUrl: "https://www.youtube.com/@victorsaha2012", uploadDate: "2026-03-08T06:59:12-07:00", seconds: 3755 },
  "4DGh4d1CjEk": { title: "যে ভুল কনটেন্ট ক্রিয়েটরদের বন্ধ করা উচিত! | Saif Shaon | The H Stories", channel: "The H Stories", channelUrl: "https://www.youtube.com/@thehiddenstories-bd", uploadDate: "2026-09-25T09:22:54-07:00", seconds: 4186 },
} satisfies Record<string, VideoMeta>;

export type VideoId = keyof typeof videos;
