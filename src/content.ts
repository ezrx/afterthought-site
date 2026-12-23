export type Lang = 'en' | 'id'

export const LINKEDIN = 'https://www.linkedin.com/in/rezariyadhi/'

const en = {
  title: 'AfterThought: what happens after the thought',
  description: 'AfterThought keeps the ideas from your AI chats in one folder you own, whichever AI you use.',
  skip: 'Skip to content',
  nav: { why: 'Why', how: 'How it works', team: 'Teams', faq: 'Questions' },
  hero: {
    h: 'What happens after the thought.',
    p: 'AfterThought keeps the ideas from your AI chats in one folder you own. Switch to another AI, and it can pick up where the last one stopped.',
    cta: 'See how it works',
  },
  why: {
    h: 'You already had that idea. In January.',
    p: [
      'You worked out the prices for a coffee cart with ChatGPT. Two weeks later you asked Claude about the same cart, and started again from zero. The first answer is still there, somewhere under forty other chats.',
      'Chat apps keep conversations in the order you had them. To find a decision, you have to remember which day you made it, and in which app. Every new AI needs the whole story again.',
    ],
  },
  what: {
    h: 'One chat goes in. The useful parts come out.',
    p: 'AfterThought is a ready-made vault for Obsidian, a free notes app, plus a set of rules that tell your AI how to file things. Save a chat about the coffee cart and you get:',
    parts: [
      ['session', 'Session:', 'a clean summary of what you discussed'],
      ['idea', 'Idea:', '“Pay-what-you-want pricing”, with its own note'],
      ['project', 'Project:', 'Coffee Cart, with its decisions and open questions'],
    ],
  },
  linked: {
    h: 'The next time it comes up, it lands in the same place.',
    p: 'Mention the idea again in February and the AI adds to the note you already have. You can see when it first came up and what changed since.',
    parts: [
      ['topic', 'Topics', 'appear once a theme keeps returning.'],
      ['recap', 'A weekly recap', 'lists what you decided, what is still open, and which old ideas you have not touched for a month.'],
    ],
  },
  context: {
    h: 'Change the AI. Keep the context.',
    p: 'Your ideas and decisions live in the folder, so they don’t depend on one company’s chat history. Start the coffee cart with Claude and continue next month with Gemini CLI. It reads the same notes and the same rules, so you don’t have to explain the project again.',
    note: 'This works with AIs that can open the folder. In a chat-only app, paste in the note you want to continue from.',
    reader: 'Now reading your notes',
  },
  how: {
    h: 'How you use it',
    steps: [
      ['Talk.', 'Brainstorm with the AI you already use, or type a quick note on your phone.'],
      ['Save.', 'Type `save` at the end of the chat, then paste the summary into your Inbox. If your AI can open the vault folder, say “save this session” and it writes the note itself.'],
      ['Tidy up.', 'On your computer, say “process inbox”. The AI files everything and logs what it changed.'],
    ],
    p: 'You set up the vault and the `save` instruction once, in about 15 minutes. You don’t need to code.',
    note: 'Your phone can capture notes. Filing them needs a computer and an AI that can open folders, such as Claude, Codex, Cursor or Gemini CLI.',
  },
  team: {
    h: 'Share one project. Keep the rest to yourself.',
    p: 'When everyone on a team briefs their own AI, each AI gets a slightly different story. Share the project instead, and every member’s AI can read the same notes and the decisions you agreed on.',
    choose: 'Every project starts private. You choose where it goes:',
    path: [['Organization', 'Newweb Company'], ['Project', 'Website A'], ['Team', 'Engineer']],
    list: [
      'You see a list of what will be copied before anything leaves your vault.',
      'Notes with an email address or phone number are held back. Your Inbox, sessions and personal folder are never included.',
      'Each shared note shows who sent it and from which team.',
      'If a teammate has edited the same note, both versions are kept and the conflict goes on the agenda for your next meeting.',
    ],
    after: 'It runs on a folder that every member can sync. Obsidian Sync does this inside Obsidian. It is a paid service from the makers of the app, so using it also supports them, and each member needs a subscription. Google Drive, iCloud Drive, Dropbox and OneDrive work too, and have free plans. You manage sharing with buttons in a panel in your browser.',
    note: 'Everyone who can open an organization’s folder can read all the projects in it. Use a separate organization for anything some members should not see.',
  },
  roles: {
    h: 'Ask for a second opinion. Or three.',
    p: 'Your AI can answer as different specialists: a strategist, a critic, a writer, someone who watches the money. There are 13 roles. It suggests a few that fit your work, and you pick.',
    chat: [
      ['You', 'Ask the team: should I buy the espresso machine second-hand?'],
      ['Finance', 'Compare the repair cost with the price gap first.'],
      ['Critic', 'You haven’t chosen a location yet. Why buy a machine now?'],
      ['Your decision', 'Location first, or machine first?'],
    ],
    after: 'The team shows you where it disagrees and leaves the decision to you. It asks before it sends, publishes, pays for or deletes anything.',
    note: 'Sample conversation. The roles are AI viewpoints. For health, legal, tax or investment decisions, ask a professional.',
  },
  yours: {
    h: 'They are files on your computer.',
    p: [
      'Your notes are plain text files, so you can read them without AfterThought and take them to another app.',
      'One folder, `60 Personal`, is for your own writing. The AI is told it may read it and must never edit it. If something should not reach a cloud AI at all, keep it out of the vault or use a model that runs on your computer.',
    ],
  },
  faq: {
    h: 'Questions',
    items: [
      ['Do I need to pay for an AI?', 'You can start with a free chat AI and paste notes by hand. Tools that open folders on your computer may need a paid plan.'],
      ['Who can see my notes?', 'AfterThought has no server and no account. The AI you use receives the notes it reads, and your cloud storage keeps the files you sync.'],
      ['What if the AI files something wrong?', 'Every change goes in a log, and its rules tell it to archive old notes instead of deleting them. Tell it what to fix, or edit the note yourself.'],
      ['Is it finished?', 'The personal vault works today. Team sharing and the AI team are in beta.'],
    ],
  },
  close: {
    h: 'Which idea do you keep having?',
    p: [
      'Mine kept getting lost in old chats. Every time I moved to another AI, I had to explain everything again. I wanted my ideas in one place, whichever AI I use, and a way to share them with a team so we all work from the same agreed context. So I started building AfterThought.',
      'If you have the same problem, or you see a hole in this, I’d like to hear it.',
    ],
    cta: 'Message me on LinkedIn',
  },
  footer: 'Made by',
}

export type Content = typeof en

const id: Content = {
  title: 'AfterThought: yang terjadi setelah kamu berpikir',
  description: 'AfterThought menyimpan ide dari obrolanmu dengan AI di satu folder milikmu sendiri, apa pun AI yang kamu pakai.',
  skip: 'Langsung ke isi',
  nav: { why: 'Kenapa', how: 'Cara kerja', team: 'Tim', faq: 'Tanya jawab' },
  hero: {
    h: 'Yang terjadi setelah kamu berpikir.',
    p: 'AfterThought menyimpan ide dari obrolanmu dengan AI di satu folder milikmu sendiri. Ganti ke AI lain, dan ia bisa melanjutkan dari titik terakhir.',
    cta: 'Lihat cara kerjanya',
  },
  why: {
    h: 'Ide itu sudah pernah kamu pikirkan. Bulan Januari.',
    p: [
      'Kamu menghitung harga untuk gerobak kopi bersama ChatGPT. Dua minggu kemudian kamu bertanya ke Claude soal gerobak yang sama, dan mulai lagi dari nol. Jawaban pertamanya masih ada, tertimbun di bawah empat puluh chat lain.',
      'Aplikasi chat menyimpan obrolan menurut urutan waktu. Untuk menemukan sebuah keputusan, kamu harus ingat hari apa kamu membuatnya, dan di aplikasi mana. Setiap pindah AI, kamu bercerita lagi dari awal.',
    ],
  },
  what: {
    h: 'Satu chat masuk. Bagian yang berguna keluar.',
    p: 'AfterThought adalah vault siap pakai untuk Obsidian, aplikasi catatan gratis, ditambah aturan yang memberi tahu AI-mu cara merapikan catatan. Simpan satu chat soal gerobak kopi, dan kamu mendapat:',
    parts: [
      ['session', 'Sesi:', 'ringkasan bersih dari yang kamu bahas'],
      ['idea', 'Ide:', '“Bayar seikhlasnya”, dengan catatannya sendiri'],
      ['project', 'Project:', 'Gerobak Kopi, lengkap dengan keputusan dan pertanyaan yang belum terjawab'],
    ],
  },
  linked: {
    h: 'Saat ide itu muncul lagi, ia masuk ke tempat yang sama.',
    p: 'Sebut ide itu lagi di bulan Februari, dan AI menambahkannya ke catatan yang sudah ada. Kamu bisa melihat kapan ide itu pertama muncul dan apa yang berubah sejak itu.',
    parts: [
      ['topic', 'Topik', 'terbentuk ketika sebuah tema terus kembali.'],
      ['recap', 'Recap mingguan', 'mencatat apa yang kamu putuskan, apa yang masih terbuka, dan ide lama mana yang sudah sebulan tidak kamu sentuh.'],
    ],
  },
  context: {
    h: 'Ganti AI-nya. Konteksnya tetap.',
    p: 'Ide dan keputusanmu tersimpan di folder, jadi tidak bergantung pada riwayat chat satu aplikasi. Mulai bahas gerobak kopi dengan Claude, lalu lanjutkan bulan depan dengan Gemini CLI. Ia membaca catatan dan aturan yang sama, jadi kamu tidak perlu menjelaskan project-nya lagi.',
    note: 'Ini berlaku untuk AI yang bisa membuka folder. Di aplikasi yang hanya bisa chat, tempelkan catatan yang mau dilanjutkan.',
    reader: 'Sedang membaca catatanmu',
  },
  how: {
    h: 'Cara memakainya',
    steps: [
      ['Ngobrol.', 'Brainstorming dengan AI yang biasa kamu pakai, atau ketik catatan singkat di HP.'],
      ['Simpan.', 'Ketik `save` di akhir chat, lalu tempel ringkasannya ke Inbox. Kalau AI-mu bisa membuka folder vault, bilang “simpan sesi ini” dan ia menulis catatannya sendiri.'],
      ['Rapikan.', 'Di komputer, bilang “proses inbox”. AI memilah semuanya dan mencatat apa saja yang ia ubah.'],
    ],
    p: 'Vault dan perintah `save` cukup disiapkan sekali, sekitar 15 menit. Tidak perlu bisa coding.',
    note: 'HP bisa dipakai untuk mencatat. Merapikannya butuh komputer dan AI yang bisa membuka folder, misalnya Claude, Codex, Cursor, atau Gemini CLI.',
  },
  team: {
    h: 'Bagikan satu project. Sisanya tetap milikmu.',
    p: 'Kalau tiap anggota tim menjelaskan project ke AI-nya masing-masing, tiap AI menerima cerita yang sedikit berbeda. Bagikan project-nya, dan AI setiap anggota bisa membaca catatan yang sama, termasuk keputusan yang sudah disepakati bersama.',
    choose: 'Semua project awalnya privat. Kamu yang memilih tujuannya:',
    path: [['Organisasi', 'Newweb Company'], ['Project', 'Website A'], ['Tim', 'Engineer']],
    list: [
      'Kamu melihat daftar yang akan disalin sebelum ada yang keluar dari vault-mu.',
      'Catatan yang berisi email atau nomor HP ditahan. Inbox, sesi, dan folder pribadimu tidak pernah ikut.',
      'Setiap catatan yang dibagikan menunjukkan siapa pengirimnya dan dari tim mana.',
      'Kalau rekanmu sudah mengubah catatan yang sama, kedua versi disimpan dan konfliknya masuk agenda meeting berikutnya.',
    ],
    after: 'Semuanya berjalan di folder yang bisa disinkronkan setiap anggota. Obsidian Sync melakukannya langsung di dalam Obsidian. Ini layanan berbayar dari pembuat aplikasinya, jadi memakainya juga mendukung mereka, dan setiap anggota perlu berlangganan. Google Drive, iCloud Drive, Dropbox, dan OneDrive juga bisa dipakai dan punya paket gratis. Kamu mengatur pembagiannya dengan tombol, lewat panel di browser.',
    note: 'Semua orang yang bisa membuka folder organisasi dapat membaca seluruh project di dalamnya. Pakai organisasi terpisah untuk hal yang tidak boleh dilihat sebagian anggota.',
  },
  roles: {
    h: 'Minta pendapat kedua. Atau ketiga.',
    p: 'AI-mu bisa menjawab sebagai beberapa spesialis: ahli strategi, pengkritik, penulis, atau yang menjaga urusan uang. Ada 13 peran. AI menyarankan beberapa yang cocok dengan pekerjaanmu, kamu yang memilih.',
    chat: [
      ['Kamu', 'Tanya tim: sebaiknya aku beli mesin espresso bekas?'],
      ['Finance', 'Bandingkan dulu biaya servis dengan selisih harganya.'],
      ['Critic', 'Lokasinya saja belum kamu pilih. Kenapa beli mesin sekarang?'],
      ['Keputusanmu', 'Lokasi dulu, atau mesin dulu?'],
    ],
    after: 'Tim menunjukkan di mana mereka berbeda pendapat dan menyerahkan keputusannya padamu. Mereka bertanya dulu sebelum mengirim, menerbitkan, membayar, atau menghapus apa pun.',
    note: 'Contoh percakapan. Peran-peran ini adalah sudut pandang AI. Untuk keputusan kesehatan, hukum, pajak, atau investasi, tanyakan ke profesional.',
  },
  yours: {
    h: 'Semuanya file di komputermu.',
    p: [
      'Catatanmu berupa file teks biasa. Kamu bisa membacanya tanpa AfterThought dan membawanya ke aplikasi lain.',
      'Satu folder, `60 Personal`, khusus untuk tulisanmu sendiri. AI diberi aturan boleh membacanya dan tidak boleh mengubahnya. Kalau ada hal yang sama sekali tidak boleh sampai ke AI cloud, simpan di luar vault atau pakai model yang berjalan di komputermu.',
    ],
  },
  faq: {
    h: 'Tanya jawab',
    items: [
      ['Harus pakai AI berbayar?', 'Kamu bisa mulai dengan AI chat gratis dan menempel catatan secara manual. Alat yang bisa membuka folder di komputer mungkin butuh paket berbayar.'],
      ['Siapa yang bisa melihat catatanku?', 'AfterThought tidak punya server dan tidak butuh akun. AI yang kamu pakai menerima catatan yang ia baca, dan penyimpanan cloud-mu menyimpan file yang kamu sinkronkan.'],
      ['Kalau AI salah menaruh catatan?', 'Setiap perubahan dicatat di log, dan aturannya meminta AI mengarsipkan catatan lama, bukan menghapusnya. Minta AI memperbaikinya, atau ubah sendiri catatannya.'],
      ['Sudah jadi?', 'Vault pribadinya sudah bisa dipakai. Berbagi dengan tim dan tim AI masih beta.'],
    ],
  },
  close: {
    h: 'Ide apa yang terus muncul di kepalamu?',
    p: [
      'Ideku sendiri terus hilang di chat lama. Setiap pindah ke AI lain, aku harus menjelaskan semuanya lagi. Aku ingin ideku tersimpan di satu tempat, apa pun AI yang kupakai, dan bisa dibagikan ke tim supaya semua bekerja dari konteks yang sudah disepakati bersama. Dari situ aku mulai membuat AfterThought.',
      'Kalau kamu punya masalah yang sama, atau melihat ada yang kurang, aku ingin mendengarnya.',
    ],
    cta: 'Kirim pesan di LinkedIn',
  },
  footer: 'Dibuat oleh',
}

export const content: Record<Lang, Content> = { en, id }
