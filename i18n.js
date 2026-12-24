/* ─────────────────────────────────────────────────────────────
   语言切换 · Language switch — 中文 / English / Bahasa Malaysia
   只翻译主要部分：导航、首屏、贷款计算、MRTA/MLTA、服务、联系。
   其余（认识 Michael、常见问题、服务内页）保持中文。
   做法：以中文原文作为 key，切换时遍历指定区块的文字节点替换。
   第一次运行会把原文存进 dataset，所以切回中文永远不会丢字。
   ───────────────────────────────────────────────────────────── */
(function () {
  var T = {
/* ── nav / hero ── */
"服务":{en:"Services",ms:"Perkhidmatan"},
"贷款计算":{en:"Calculator",ms:"Kalkulator"},
"认识 Michael":{en:"About Michael",ms:"Tentang Michael"},
"留下联系方式 ↗":{en:"Get in touch ↗",ms:"Hubungi saya ↗"},
"买房或转贷，":{en:"Buying or refinancing?",ms:"Nak beli rumah atau refinance?"},
"先把房贷算清楚。":{en:"Start with the loan numbers.",ms:"Kira pinjaman dulu."},
"我是 Michael Liang。我帮你比较月供、总利息和贷款条件，再一起整理申请文件。":{en:"I’m Michael Liang. I’ll help you compare monthly payments, total interest and loan terms, then prepare the application documents with you.",ms:"Saya Michael Liang. Saya bantu anda bandingkan ansuran bulanan, jumlah faedah dan syarat pinjaman, kemudian sediakan dokumen permohonan bersama."},
"WhatsApp Michael ↗":{en:"WhatsApp Michael ↗",ms:"WhatsApp Michael ↗"},
"WhatsApp 咨询 ↗":{en:"Chat on WhatsApp ↗",ms:"Chat di WhatsApp ↗"},
"WhatsApp 无需填表。最终批准与条款由银行决定。":{en:"No form needed. Approval and final terms are up to the bank.",ms:"Tak perlu isi borang. Kelulusan dan syarat akhir ditentukan oleh bank."},
"房贷 · 转贷 · 保障比较":{en:"Home loans · Refinance · Protection",ms:"Pinjaman rumah · Refinance · Perlindungan"},
"算月供":{en:"Calculator",ms:"Kalkulator"},
"房贷与保障，":{en:"Your loan and your cover,",ms:"Pinjaman dan perlindungan,"},
"一起看清楚。":{en:"seen clearly.",ms:"dilihat dengan jelas."},
"买房 Housing loan":{en:"Housing loan",ms:"Pinjaman rumah"},
"转贷 Refinance":{en:"Refinance",ms:"Refinance"},
"房贷保障 Protection":{en:"Protection",ms:"Perlindungan"},
"买房或考虑转贷？我是 Michael Liang，帮你比较月供、总利息与贷款条件，再一起整理申请文件、跟进审核。最终批准与条款由银行决定。":
 {en:"Buying, or thinking about refinancing? I am Michael Liang. I compare the monthly payment, the total interest and the loan terms with you, then help prepare the documents and follow the approval through. The final decision and terms rest with the bank.",
  ms:"Nak beli rumah atau fikir nak refinance? Saya Michael Liang. Saya bandingkan ansuran bulanan, jumlah faedah dan syarat pinjaman bersama anda, kemudian bantu sediakan dokumen dan ikut proses kelulusan. Keputusan dan syarat akhir di tangan bank."},
"预约初步咨询":{en:"Book a first chat",ms:"Buat temu janji"},
"自己先算一算 ↗":{en:"Try the calculator ↗",ms:"Cuba kalkulator ↗"},
"Loan Connect 官方系统操作":{en:"Submitted through Loan Connect",ms:"Dihantar melalui Loan Connect"},
"7人团队，各司其职":{en:"A team of 7, each with a role",ms:"Pasukan 7 orang, setiap satu ada peranan"},
"WhatsApp 全程可追踪":{en:"Everything traceable on WhatsApp",ms:"Semua boleh dijejak di WhatsApp"},
"房贷规划 · 保障比较":{en:"Loan planning · Protection comparison",ms:"Perancangan pinjaman · Perbandingan perlindungan"},
"YOUR ADVISOR · 你的顾问":{en:"YOUR ADVISOR",ms:"PENASIHAT ANDA"},
"和 Michael 聊聊 ↗":{en:"Talk to Michael ↗",ms:"Berbual dengan Michael ↗"},
/* ── strip ── */
"01 / 算清数字":{en:"01 / Run the numbers",ms:"01 / Kira dahulu"},
"比较月供与总利息":{en:"Compare payment and total interest",ms:"Banding ansuran dan jumlah faedah"},
"02 / 理解保障":{en:"02 / Understand the cover",ms:"02 / Faham perlindungan"},
"看懂 MRTA 与 MLTA":{en:"Make sense of MRTA and MLTA",ms:"Fahami MRTA dan MLTA"},
"03 / 聊聊情况":{en:"03 / Talk it through",ms:"03 / Berbincang"},
"让 Michael 帮你理清方向":{en:"Let Michael help you find the direction",ms:"Biar Michael bantu cari arah"},
/* ── tabs ── */
"MRTA / MLTA":{en:"MRTA / MLTA",ms:"MRTA / MLTA"},
"服务项目":{en:"Services",ms:"Perkhidmatan"},
"常见问题":{en:"FAQ",ms:"Soalan Lazim"},
"联系我":{en:"Contact",ms:"Hubungi"},
/* ── calculator ── */
"Loan comparison · 贷款比较":{en:"Loan comparison",ms:"Perbandingan pinjaman"},
"月供少一点，":{en:"A smaller monthly payment —",ms:"Ansuran lebih rendah —"},
"总利息也会少吗？":{en:"does it mean less interest?",ms:"adakah faedah pun kurang?"},
"用同一贷款金额，试着调整利率与年限。一起看每月负担和整段贷款的成本。":
 {en:"Keep the loan amount fixed and adjust the rate and the tenure. See what it does to the monthly burden and to the cost of the whole loan.",
  ms:"Kekalkan jumlah pinjaman, ubah kadar dan tempoh. Lihat kesannya pada beban bulanan dan kos sepanjang pinjaman."},
"贷款金额 / 未偿还本金 (RM)":{en:"Loan amount / outstanding principal (RM)",ms:"Jumlah pinjaman / baki pokok (RM)"},
"重设示例":{en:"Reset example",ms:"Set semula"},
"方案 A · 当前 / 第一份报价":{en:"Option A · current / first quote",ms:"Pilihan A · semasa / sebut harga pertama"},
"方案 B · 新方案 / 第二份报价":{en:"Option B · new / second quote",ms:"Pilihan B · baharu / sebut harga kedua"},
"年利率 Interest (% p.a.)":{en:"Interest rate (% p.a.)",ms:"Kadar faedah (% setahun)"},
"年限 / 剩余年限 (years)":{en:"Tenure / remaining years",ms:"Tempoh / baki tahun"},
"预估月供 Monthly payment":{en:"Estimated monthly payment",ms:"Anggaran ansuran bulanan"},
"总利息":{en:"Total interest",ms:"Jumlah faedah"},
"总还款（本金 + 利息）":{en:"Total repayment (principal + interest)",ms:"Jumlah bayaran (pokok + faedah)"},
"把比较结果带到咨询表 →":{en:"Take this comparison to the enquiry form →",ms:"Bawa perbandingan ini ke borang →"},
"了解服务":{en:"See the services",ms:"Lihat perkhidmatan"},
"示例利率不是银行报价。按每月等额本息、利率全期不变计算，不含律师费、估价费、印花税、保险、锁定期罚款及其他费用；未模拟每日计息、额外还款或浮动利率。年限较长可降低月供，但可能增加总利息。转贷请填现有剩余本金及剩余年限；此工具不计算套现或转贷回本期。":
 {en:"Example rates are not bank quotes. Estimates use equal monthly payments and a rate that stays fixed throughout the term. They exclude legal and valuation fees, stamp duty, insurance, lock-in penalties and other costs. They do not model daily interest, extra repayments or variable rates. A longer term can lower monthly payments but may increase total interest. For refinancing, enter your outstanding principal and remaining term. This tool does not calculate cash-out or the refinance break-even period.",
  ms:"Kadar contoh bukan sebut harga bank. Anggaran menggunakan ansuran bulanan sama rata dengan kadar yang kekal sepanjang tempoh. Anggaran tidak termasuk fi guaman dan penilaian, duti setem, insurans, penalti tempoh terkunci atau kos lain. Faedah harian, bayaran tambahan dan kadar berubah tidak diambil kira. Tempoh lebih panjang boleh mengurangkan ansuran bulanan tetapi mungkin menambah jumlah faedah. Untuk refinance, masukkan baki pokok dan baki tempoh. Kalkulator ini tidak mengira tunai tambahan atau tempoh pulang modal refinance."},
"输入仅在当前页面计算，不会自动发送。结果为估算，不代表可贷额度或批准。":
 {en:"Everything is calculated in your browser and nothing is sent automatically. These are estimates, not a lending limit or an approval.",
  ms:"Semua dikira dalam pelayar anda dan tiada apa dihantar secara automatik. Ini anggaran sahaja, bukan had pinjaman atau kelulusan."},
/* ── MRTA / MLTA ── */
"MRTA 与 MLTA，":{en:"MRTA and MLTA —",ms:"MRTA dan MLTA —"},
"先看懂，再选择。":{en:"understand first, then choose.",ms:"faham dahulu, baru pilih."},
"同样是房贷保障，保额变化和具体条款可以很不一样。把报价放在一起，比较才有意义。":
 {en:"Both cover a mortgage, but how the sum assured moves and what the terms say can differ sharply. Putting the quotes side by side is what makes a comparison mean something.",
  ms:"Dua-dua melindungi pinjaman rumah, tetapi cara jumlah perlindungan berubah dan syaratnya boleh sangat berbeza. Letak sebut harga bersebelahan, barulah perbandingan bermakna."},
"贷款金额 Loan (RM)":{en:"Loan amount (RM)",ms:"Jumlah pinjaman (RM)"},
"贷款年限 Tenure (years)":{en:"Tenure (years)",ms:"Tempoh (tahun)"},
"年利率 Rate (% p.a.)":{en:"Rate (% p.a.)",ms:"Kadar (% setahun)"},
"MRTA 保额 ≈ 房贷余额":{en:"MRTA cover ≈ outstanding loan",ms:"Perlindungan MRTA ≈ baki pinjaman"},
"MLTA 水平保额":{en:"MLTA level cover",ms:"Perlindungan rata MLTA"},
"差额 — MLTA 多出的保障":{en:"The gap — extra cover from MLTA",ms:"Jurang — perlindungan tambahan MLTA"},
"保额逐步递减":{en:"Cover reduces over time",ms:"Perlindungan menurun"},
"保额保持水平":{en:"Cover stays level",ms:"Perlindungan kekal rata"},
"保额按保单的递减表逐年下降，设计上贴着贷款余额走。不保证每个时间点都刚好等于当时的实际余额。":
 {en:"The sum assured falls each year along the policy's own reducing schedule, designed to track the outstanding loan. It is not guaranteed to equal the actual balance at every point.",
  ms:"Jumlah perlindungan menurun setiap tahun mengikut jadual polisi, direka mengikut baki pinjaman. Ia tidak dijamin sama dengan baki sebenar pada setiap masa."},
"在约定保障期内维持同一个保额。贷款余额下降后，保额与余额之间的差额仍在保障范围内。":
 {en:"The sum assured stays the same through the agreed term. As the loan balance falls, the difference between the cover and the balance remains insured.",
  ms:"Jumlah perlindungan kekal sepanjang tempoh. Apabila baki pinjaman turun, bezanya masih dilindungi."},
"常见一次性保费，可融入贷款":{en:"Usually a single premium, financeable into the loan",ms:"Biasanya premium sekali, boleh dimasukkan ke pinjaman"},
"保额随时间下降":{en:"Cover falls over time",ms:"Perlindungan turun mengikut masa"},
"贷款还清后保障通常结束":{en:"Cover usually ends once the loan is settled",ms:"Perlindungan biasanya tamat bila pinjaman selesai"},
"可能一次性或分期缴费，看产品":{en:"Single or instalment premium, depending on the product",ms:"Premium sekali atau ansuran, bergantung produk"},
"保额在保障期内不变":{en:"Cover unchanged through the term",ms:"Perlindungan tidak berubah sepanjang tempoh"},
"部分产品有现金价值，须核对条款":{en:"Some products carry cash value — check the terms",ms:"Sesetengah produk ada nilai tunai — semak syarat"},
"图表为教育用途的示意计算，依你输入的数字推算，不是任何保单的报价、现金价值或赔款预测。实际保额表、保费与条款以保险公司的产品披露文件为准。":
 {en:"The chart is an illustrative calculation for education, worked from the figures you enter. It is not a quote, a cash value or a claim projection for any policy. The actual schedule, premium and terms are those in the insurer's product disclosure sheet.",
  ms:"Carta ini pengiraan ilustrasi untuk pendidikan, berdasarkan angka yang anda masukkan. Ia bukan sebut harga, nilai tunai atau unjuran tuntutan. Jadual, premium dan syarat sebenar ikut dokumen pendedahan produk penanggung insurans."},
"比较的关键，是你的贷款与家庭需要。":{en:"What matters is your loan and what your family needs.",ms:"Yang penting ialah pinjaman anda dan keperluan keluarga."},
"请 Michael 帮我比较 ↗":{en:"Ask Michael to compare ↗",ms:"Minta Michael banding ↗"},
/* ── band ── */
"数字看过了，":{en:"You have seen the numbers.",ms:"Nombor sudah dilihat."},
"下一步聊聊你的情况。":{en:"Now let's talk about your situation.",ms:"Sekarang mari bincang situasi anda."},
"留下称呼、电话和想了解的项目，通过 WhatsApp 发给 Michael。":
 {en:"Leave your name, number and what you want to know — it goes to Michael on WhatsApp.",
  ms:"Tinggalkan nama, nombor dan apa yang anda nak tahu — ia pergi ke WhatsApp Michael."},
"留下联系方式，开始咨询 ↗":{en:"Leave your details to start ↗",ms:"Tinggalkan maklumat untuk mula ↗"}
  };
  window.__I18N_T = T;
})();

/* 服务 + 联系 + 切换逻辑 */
(function () {
  var T = window.__I18N_T;
  var MORE = {
"服务项目 Services":{en:"Services",ms:"Perkhidmatan"},
"我每天都在处理这些事":{en:"This is what I do every day",ms:"Ini kerja harian saya"},
"每个服务在做什么、适合谁。不确定需要哪一个，留言问我就好。":
 {en:"What each service does and who it suits. Not sure which one? Just message me.",
  ms:"Apa setiap perkhidmatan buat dan sesuai untuk siapa. Tak pasti yang mana? Mesej saya."},
"房屋贷款":{en:"Housing Loan",ms:"Pinjaman Perumahan"},
"选银行、算 DSR、备文件到批准，整个流程我帮你跑。":
 {en:"Choosing the bank, working out DSR, documents, approval — I run the whole process with you.",
  ms:"Pilih bank, kira DSR, sedia dokumen, kelulusan — saya uruskan semuanya bersama anda."},
"适合：第一次买房 / 换房的人":{en:"For: first-time buyers and upgraders",ms:"Untuk: pembeli kali pertama atau tukar rumah"},
"问问看 →":{en:"Ask about this →",ms:"Tanya →"},
"想换低利率、套现或合并债务？先算划不划算，再决定做不做。":
 {en:"Lower rate, cash out or consolidate? I work out whether it is worth it before you move.",
  ms:"Kadar rendah, cash out atau gabung hutang? Saya kira dulu sama ada berbaloi."},
"适合：已经供了几年房贷的人":{en:"For: those a few years into a mortgage",ms:"Untuk: yang sudah beberapa tahun bayar pinjaman"},
"公务员房屋贷款 Government Loan":{en:"Government servant housing loan",ms:"Pinjaman perumahan kakitangan kerajaan"},
"公务员专属贷款，流程和银行不一样。常卡关的地方我熟。":
 {en:"A government-servant scheme that works differently from a bank loan. I know where it gets stuck.",
  ms:"Skim kakitangan kerajaan, prosesnya lain dari pinjaman bank. Saya tahu di mana ia tersekat."},
"适合：公务员 / Kakitangan Kerajaan":{en:"For: government servants",ms:"Untuk: kakitangan kerajaan"},
"房产估价协助":{en:"Property Valuation Assist",ms:"Bantuan Penilaian Hartanah"},
"房子现在值多少？安排估价、看懂报告，再对照贷款额度。":
 {en:"What is your property worth now? I arrange the valuation, read the report with you, then line it up against your loan.",
  ms:"Berapa nilai rumah anda sekarang? Saya aturkan penilaian, baca laporan bersama anda, dan bandingkan dengan pinjaman."},
"适合：准备转贷、套现或卖房的人":{en:"For: those refinancing, cashing out or selling",ms:"Untuk: yang nak refinance, cash out atau jual"},
"律师 / 室内设计转介":{en:"Lawyer & Interior Referral",ms:"Rujukan Peguam & Reka Dalaman"},
"合约要律师，装修要设计师。介绍我合作过的人给你。":
 {en:"The contract needs a lawyer, the renovation needs a designer. I introduce people I have worked with.",
  ms:"Kontrak perlu peguam, ubah suai perlu pereka. Saya kenalkan orang yang saya pernah bekerjasama."},
"适合：需要律师或装修设计的人":{en:"For: anyone needing a lawyer or a designer",ms:"Untuk: sesiapa perlukan peguam atau pereka"},
"加入我们":{en:"Join Us",ms:"Sertai Kami"},
"MLTA 房贷保险":{en:"MLTA Mortgage Insurance",ms:"Insurans Pinjaman MLTA"},
"不确定该问哪个？":{en:"Not sure which one to ask about?",ms:"Tak pasti nak tanya yang mana?"},
"了解详情 →":{en:"Find out more →",ms:"Ketahui lanjut →"},
"直接留言给我 →":{en:"Just message me →",ms:"Terus mesej saya →"},
"先看 MRTA / MLTA 比较 →":{en:"See the MRTA / MLTA comparison →",ms:"Lihat perbandingan MRTA / MLTA →"},
/* ── contact ── */
"联系我 Contact":{en:"Contact",ms:"Hubungi"},
"有个方向了？我们聊聊。":{en:"Got a direction? Let's talk.",ms:"Sudah ada arah? Mari berbincang."},
"填好以下资料，按下按钮会打开WhatsApp，把你的资料整理好发给我 — 我看到会尽快回复你。":
 {en:"Fill this in and the button opens WhatsApp with your details tidied up and ready to send. I reply as soon as I see it.",
  ms:"Isi ini dan butang akan buka WhatsApp dengan maklumat anda tersusun dan sedia dihantar. Saya balas sebaik nampak."},
"最快回复，直接对话":{en:"Fastest reply, straight to chat",ms:"Balasan terpantas, terus berbual"},
"电邮 Email":{en:"Email",ms:"E-mel"},
"姓名 Name":{en:"Name",ms:"Nama"},
"联系电话 / WhatsApp":{en:"Phone / WhatsApp",ms:"Telefon / WhatsApp"},
"地区 Area":{en:"Area",ms:"Kawasan"},
"月收入 Monthly Income (RM)":{en:"Monthly income (RM)",ms:"Pendapatan bulanan (RM)"},
"我想咨询":{en:"I want to ask about",ms:"Saya nak tanya tentang"},
"房屋贷款 New Housing Loan":{en:"New housing loan",ms:"Pinjaman rumah baharu"},
"LPPSA 公务员贷款":{en:"LPPSA government loan",ms:"Pinjaman LPPSA"},
"MRTA / MLTA 比较":{en:"MRTA / MLTA comparison",ms:"Perbandingan MRTA / MLTA"},
"加入团队 Join Us":{en:"Joining the team",ms:"Sertai pasukan"},
"还不确定，想先了解一下":{en:"Not sure yet, just exploring",ms:"Belum pasti, nak tahu dulu"},
"简单说说你的情况（可留空）":{en:"Tell me a bit about your situation (optional)",ms:"Ceritakan sedikit situasi anda (pilihan)"},
"请先填写姓名、电话和咨询项目，并勾选同意，才能发送 🙂":{en:"Name, phone, topic and the consent box first, then you can send 🙂",ms:"Isi nama, telefon, topik dan tandakan persetujuan dahulu 🙂"},
"我同意富二贷（Michael Liang）收集并使用我填写的资料，用于回复本次咨询及后续跟进。I agree that 富二贷 (Michael Liang) may collect and use the details I submit to respond to this enquiry and follow up.":{en:"I agree that 富二贷 (Michael Liang) may collect and use the details I submit to respond to this enquiry and follow up.",ms:"Saya bersetuju 富二贷 (Michael Liang) mengumpul dan menggunakan maklumat yang saya isi untuk membalas pertanyaan ini dan membuat susulan. I agree that 富二贷 (Michael Liang) may collect and use the details I submit to respond to this enquiry and follow up."},
"我们只保存你在此填写的资料，不会出售或转交给无关第三方。你可以随时通过 WhatsApp 或电邮要求查看、更正或删除。We keep only what you enter here and never sell it or pass it to unrelated parties. You may ask to view, correct or delete it at any time by WhatsApp or email.":{en:"We keep only what you enter here and never sell it or pass it to unrelated parties. You may ask to view, correct or delete it at any time by WhatsApp or email.",ms:"Kami hanya simpan apa yang anda isi di sini dan tidak akan menjual atau menyerahkannya kepada pihak yang tidak berkaitan. Anda boleh minta untuk lihat, betulkan atau padam pada bila-bila masa melalui WhatsApp atau e-mel."},
"详见隐私政策 Privacy Notice":{en:"See the Privacy Notice",ms:"Lihat Notis Privasi"},
"打开 WhatsApp，确认后发送":{en:"Open WhatsApp and send",ms:"Buka WhatsApp dan hantar"},
"按下按钮后，本站会先保存你填写的资料，再打开 WhatsApp 让你确认发送给 Michael。月收入可留空；初步咨询无需提供身份证或银行文件。":
 {en:"When you press the button, this site first saves what you typed, then opens WhatsApp for you to confirm and send to Michael. Income is optional, and a first chat needs no IC or bank documents.",
  ms:"Apabila anda tekan butang, laman ini simpan dahulu maklumat yang anda isi, kemudian buka WhatsApp untuk anda sahkan dan hantar kepada Michael. Pendapatan pilihan sahaja; perbualan awal tidak perlu IC atau dokumen bank."},
"或直接邮件：":{en:"Or email directly:",ms:"Atau e-mel terus:"},
"你的名字":{en:"Your name",ms:"Nama anda"},
"例如：012-3456789":{en:"e.g. 012-3456789",ms:"cth. 012-3456789"},
"例如：Penang, KL":{en:"e.g. Penang, KL",ms:"cth. Penang, KL"},
"例如：5000":{en:"e.g. 5000",ms:"cth. 5000"},
"例如：想买RM50万的房子，第一次贷款，想知道要准备多少钱":
 {en:"e.g. Looking at a RM500k home, first loan, want to know what to prepare",
  ms:"cth. Nak beli rumah RM500k, pinjaman pertama, nak tahu apa perlu disediakan"},
/* chart readout, rebuilt by JS on every change */
"每月相差":{en:"Monthly difference",ms:"Beza sebulan"},
"第 15 年的房贷余额":{en:"Outstanding loan in year 15",ms:"Baki pinjaman tahun ke-15"},
"当年 MRTA 的保额（贴着余额）":{en:"MRTA cover that year (tracking the balance)",ms:"Perlindungan MRTA tahun itu (ikut baki)"},
"当年 MLTA 的保额（维持水平）":{en:"MLTA cover that year (stays level)",ms:"Perlindungan MLTA tahun itu (kekal rata)"},
"两者差额 — MLTA 多出来的保障":{en:"The difference — extra cover from MLTA",ms:"Bezanya — perlindungan tambahan MLTA"}
  };
  for (var k in MORE) T[k] = MORE[k];

  /* ── 13 Dec 2026: whole page in three languages. English is the main language.
     zh = Malaysian-Chinese wording that replaces the source (Refinance, Loan, Cash out, Lock-in, IC…). ── */
  var EXTRA = {
"买房或转贷，":{zh:"买房或 Refinance，"},
"先把房贷算清楚。":{zh:"先把 Loan 算清楚。"},
"房贷 · 转贷 · 保障比较":{zh:"房贷 · Refinance · 保障比较"},
"转贷 Refinance":{zh:"Refinance 重新贷款"},
"买房或考虑转贷？我是 Michael Liang，帮你比较月供、总利息与贷款条件，再一起整理申请文件、跟进审核。最终批准与条款由银行决定。":{zh:"买房或想 Refinance？我是 Michael Liang，帮你比较月供、总利息和 Loan 条件，再一起准备文件、跟进 Bank 审批。最后批不批、条件怎样，由银行决定。"},
"利率降了、想套现、或想合并债务？我帮你算清楚现在转贷划不划算，不是利率一降就该马上做。":{zh:"利率降了、想 Cash out、或想合并债务？我帮你算清楚现在 Refinance 划不划算，不是利率一降就要马上做。"},
"适合：准备转贷、套现或卖房的人":{zh:"适合：准备 Refinance、Cash out 或卖屋的人"},
"适合：已经供了几年房贷的人":{zh:"适合：已经供了几年 Loan 的人"},
"公务员房屋贷款 Government Loan":{zh:"公务员房贷 Government Loan"},
"房屋贷款":{zh:"房屋 Loan"},
"房屋贷款 New Housing Loan":{zh:"买屋 Loan New Housing Loan"},
"示例利率不是银行报价。按每月等额本息、利率全期不变计算，不含律师费、估价费、印花税、保险、锁定期罚款及其他费用；未模拟每日计息、额外还款或浮动利率。年限较长可降低月供，但可能增加总利息。转贷请填现有剩余本金及剩余年限；此工具不计算套现或转贷回本期。":{zh:"示例利率不是银行报价。按每月同样供款、利率全期不变计算，不包括 Lawyer fee、Valuation fee、印花税、保险、Lock-in 罚款和其他费用；没有模拟每日计息、额外还款或浮动利率。年限拉长月供会低一点，但总利息可能更多。Refinance 请填现在剩下的本金和年限；这个工具不算 Cash out 或回本期。"},

"按下按钮后，本站会先保存你填写的资料，再打开 WhatsApp 让你确认发送给 Michael。月收入可留空；初步咨询无需提供身份证或银行文件。":{zh:"按下按钮后，本站会先保存你填写的资料，再打开 WhatsApp 让你确认发送给 Michael。月收入可留空；初步咨询无需提供IC或Bank 文件。"},
"装修工程":{en:"Renovation",ms:"Ubah suai rumah"},
"Family-run · 家族经营":{en:"Family-run, with my brother and father",ms:"Perniagaan keluarga, bersama abang dan ayah saya",zh:"家族经营 · Family-run"},
"木工、电工到整间翻新，我和家人自己做。贷款和装修一起算，预算更清楚。":{en:"Carpentry, electrical, full-home renovation — my family and I do the work ourselves. Planning the loan and the renovation together keeps the budget clear.",ms:"Kerja kayu, elektrik, ubah suai satu rumah — saya dan keluarga buat sendiri. Rancang loan dan renovation sekali, bajet lebih jelas.",zh:"木工、电工到整间 Renovation，我和家人自己做。Loan 和装修一起算，预算更清楚。"},
"适合：刚拿钥匙、想翻新旧屋的人":{en:"For: new key handovers and older homes due a makeover",ms:"Untuk: baru dapat kunci atau rumah lama yang nak diubah suai",zh:"适合：刚拿锁匙、想翻新旧屋的人"},
"问问装修 →":{en:"Ask about renovation →",ms:"Tanya tentang renovation →"},
"装修 Renovation":{en:"Renovation",ms:"Ubah suai (Renovation)"},
"成果证明 · Result proof":{en:"Result proof",ms:"Bukti hasil",zh:"Result Proof · 真实成果"},
"批下来的，才算数。":{en:"Approvals, not promises.",ms:"Kelulusan, bukan janji.",zh:"Approve 了，才算数。"},
"真实批核的案例，已隐去姓名、银行与单位资料。":{en:"Real approvals, with names, banks and unit details removed.",ms:"Kelulusan sebenar, tanpa nama, bank dan butiran unit.",zh:"真实 Approve 的 Case，已经隐藏名字、Bank 和单位资料。"},
"跳到主要内容":{en:"Skip to main content",ms:"Langkau ke kandungan utama"},
"中文":{en:"中文",ms:"中文"},
"加入 Ownlly 社区 · 真实案例、新手提问、防骗提醒 ↓":{en:"Join the Ownlly community · real cases, beginner questions, scam alerts ↓",ms:"Sertai komuniti Ownlly · kes sebenar, soalan pemula, amaran scam ↓",zh:"加入 Ownlly 社区 · 真实 Case、新手发问、防骗提醒 ↓"},
"比较保单时，重点看这六项":{en:"Six things to compare between policies",ms:"Enam perkara untuk dibandingkan antara polisi"},
"比较重点":{en:"What to compare",ms:"Perkara"},
"保障金额":{en:"Sum covered",ms:"Jumlah perlindungan"},
"按约定时间表递减。":{en:"Reduces on an agreed schedule.",ms:"Berkurang mengikut jadual yang dipersetujui."},
"通常在约定期内保持水平。":{en:"Usually stays level for the agreed term.",ms:"Biasanya kekal sama sepanjang tempoh yang dipersetujui."},
"保障事项":{en:"What is covered",ms:"Apa yang dilindungi"},
"常见为身故及永久完全残疾（TPD）；须核对定义、除外责任、年龄限制与保障结束时间。":{en:"Usually death and total permanent disability (TPD). Check the definitions, exclusions, age limits and when cover ends.",ms:"Biasanya kematian dan hilang upaya kekal menyeluruh (TPD). Semak definisi, pengecualian, had umur dan bila perlindungan tamat."},
"保费怎么付":{en:"How the premium is paid",ms:"Cara bayar premium"},
"常见为一次性保费；如加入贷款，会产生融资成本。":{en:"Usually a single premium. If it is added to the loan, you pay interest on it too.",ms:"Biasanya premium sekali bayar. Kalau dimasukkan dalam loan, anda bayar faedah ke atasnya juga."},
"可能为一次性或分期缴费，取决于产品；MLTA 不代表一定月付。":{en:"Single or instalment premium, depending on the product. MLTA does not always mean monthly payments.",ms:"Sekali bayar atau ansuran, bergantung pada produk. MLTA tidak semestinya bayaran bulanan."},
"赔款给谁":{en:"Who receives the payout",ms:"Siapa terima pampasan"},
"核对保单持有人、转让予银行的安排及受益条款。MLTA 不代表赔款一定全部直接给家人。":{en:"Check the policy owner, any assignment to the bank, and the beneficiary terms. MLTA does not always mean the whole payout goes to your family.",ms:"Semak pemilik polisi, penyerahan hak kepada bank dan terma penerima. MLTA tidak semestinya semua pampasan terus kepada keluarga."},
"现金 / 退保价值":{en:"Cash / surrender value",ms:"Nilai tunai / serahan"},
"不能只凭 MRTA / MLTA 名称判断。按产品披露文件核对是否有退保或到期利益、哪些保证、哪些不保证。":{en:"The name MRTA or MLTA does not tell you. Check the product disclosure sheet for surrender or maturity benefits, and which parts are guaranteed.",ms:"Nama MRTA atau MLTA saja tidak cukup. Semak helaian pendedahan produk untuk manfaat serahan atau matang, dan bahagian yang dijamin."},
"转贷或提前还清":{en:"Refinancing or paying off early",ms:"Refinance atau bayar habis awal",zh:"Refinance 或提早还清"},
"先问清续保、取消、转让及退保规则；不要假设保障自动跟随新贷款。":{en:"Ask about renewal, cancellation, transfer and surrender rules first. Do not assume the cover moves to your new loan.",ms:"Tanya dulu peraturan pembaharuan, pembatalan, pindahan dan serahan. Jangan anggap perlindungan ikut loan baru secara automatik.",zh:"先问清楚续保、取消、转让和退保规则；不要以为保障会自动跟去新 Loan。"},
"同一保额、同一保障期，再一起核对总保费、TPD 限制及银行要求。没有一种名称，能直接代表最适合你。":{en:"Compare at the same sum covered and term, then check total premium, TPD limits and the bank's requirements. No product name alone tells you which suits you.",ms:"Bandingkan pada jumlah dan tempoh yang sama, kemudian semak jumlah premium, had TPD dan syarat bank. Nama produk saja tidak menunjukkan mana yang sesuai."},
"资料来源与说明":{en:"Sources and notes",ms:"Sumber dan nota"},
"以上为一般教育说明，并非指定产品报价或投保建议。以保险公司的产品披露文件、利益说明及保单条款为准。资料核对日期：2026年10月10日。":{en:"General education only, not a quote or advice for any product. The insurer's disclosure sheet, benefit illustration and policy terms prevail. Checked on 10 October 2026.",ms:"Pendidikan umum sahaja, bukan sebut harga atau nasihat produk. Helaian pendedahan, ilustrasi manfaat dan terma polisi penanggung insurans yang terpakai. Disemak pada 10 Oktober 2026."},
"AmBank · MLTA 产品例子":{en:"AmBank · MLTA product example",ms:"AmBank · contoh produk MLTA"},
"来源链接仅供阅读，不表示本站与所列机构有代理或合作关系。":{en:"Links are for reading only and do not mean this site is an agent or partner of these institutions.",ms:"Pautan untuk bacaan sahaja dan tidak bermaksud laman ini ejen atau rakan institusi tersebut."},
"真实案例 · Case stories":{en:"Case stories",ms:"Kisah kes sebenar",zh:"真实 Case"},
"每个情况，都有自己的考量。":{en:"Every situation has its own considerations.",ms:"Setiap situasi ada pertimbangannya sendiri."},
"对贷款或保险顾问这份工作有兴趣？来认识我们的团队。":{en:"Interested in working as a loan or insurance adviser? Come and meet the team.",ms:"Berminat jadi penasihat loan atau insurans? Datang kenali pasukan kami.",zh:"对做 Loan 顾问、保险顾问有兴趣？来认识我们的团队。"},
"适合：想加入团队、了解机会的人":{en:"For: people interested in joining the team",ms:"Untuk: yang berminat menyertai pasukan"},
"按具体保单比较保额、保障期、保费与条款。现金价值与受益安排以产品文件为准。":{en:"I compare the actual policies: sum covered, term, premium and terms. Cash value and beneficiary arrangements follow the product documents.",ms:"Saya bandingkan polisi sebenar: jumlah, tempoh, premium dan terma. Nilai tunai dan penerima ikut dokumen produk."},
"适合：正在申请房贷、想清楚保险选择的人":{en:"For: people applying for a home loan who want to get the insurance right",ms:"Untuk: yang sedang mohon loan rumah dan nak pilih insurans dengan betul",zh:"适合：正在申请 Loan、想搞清楚保险怎么选的人"},
"大部分人来的时候也还没想清楚。说说你的情况，我帮你理方向。":{en:"Most people who come to me haven't worked out what they need yet. Tell me your situation and I'll help you find the direction.",ms:"Ramai yang datang belum tahu apa yang mereka perlukan. Ceritakan situasi anda, saya bantu cari hala tuju."},
"Before you apply · 申请前":{en:"Before you apply",ms:"Sebelum memohon"},
"先把这三件事想清楚":{en:"Think these three through first",ms:"Fikirkan tiga perkara ini dulu"},
"① 每月供款是否在预算内？":{en:"① Is the monthly instalment within budget?",ms:"① Ansuran bulanan dalam bajet?"},
"② 总利息与前期费用是多少？":{en:"② What are the total interest and upfront costs?",ms:"② Berapa jumlah faedah dan kos awal?"},
"③ 锁定期、提前还款及保险条款是否合适？":{en:"③ Do the lock-in, early repayment and insurance terms suit you?",ms:"③ Sesuaikah lock-in, bayaran awal dan terma insurans?",zh:"③ Lock-in、提早还款和保险条款合不合适？"},
"回到贷款比较 →":{en:"Back to the loan comparison →",ms:"Kembali ke perbandingan loan →"},
"可以先聊需求，再按具体情况准备文件。":{en:"Start with a chat about what you need; documents come later, based on your case.",ms:"Mula dengan berbual tentang keperluan anda; dokumen kemudian, ikut kes anda."},
"为什么选择我们":{en:"Why work with me",ms:"Kenapa pilih saya"},
"流程透明，进度可查":{en:"A clear process you can track",ms:"Proses telus, kemajuan boleh disemak"},
"全程走 Loan Connect 官方系统":{en:"Every case runs through the Loan Connect system",ms:"Setiap kes melalui sistem Loan Connect"},
"进度有记录，随时可查询。":{en:"Progress is recorded and you can check it any time.",ms:"Kemajuan direkod dan boleh disemak bila-bila masa."},
"WhatsApp沟通全程留痕":{en:"Everything in writing on WhatsApp",ms:"Semua bertulis di WhatsApp"},
"白纸黑字，不是口头说说。":{en:"In black and white, not just verbal promises.",ms:"Hitam putih, bukan janji mulut."},
"办理流程 Process":{en:"Process",ms:"Proses"},
"申请中":{en:"In progress",ms:"Dalam proses"},
"咨询与评估 — 了解你的情况，理清需要哪个方案":{en:"Consult and assess — understand your situation and what you need",ms:"Rundingan dan penilaian — faham situasi dan keperluan anda"},
"方案规划 — 比较银行/贷款产品，确认最合适的选项":{en:"Plan — compare banks and loan products, pick the best fit",ms:"Rancang — bandingkan bank dan produk loan, pilih yang paling sesuai",zh:"方案规划 — 比较 Bank 和 Loan 配套，选最适合的"},
"文件准备与系统提交 — 通过 Loan Connect 正式提交":{en:"Documents and submission — submitted through Loan Connect",ms:"Dokumen dan penghantaran — dihantar melalui Loan Connect"},
"审核跟进 — 全程跟进银行/机构审批进度":{en:"Follow-up — I follow the bank's review until a decision",ms:"Susulan — saya ikuti semakan bank sehingga keputusan",zh:"审批跟进 — 一路跟进 Bank 审批"},
"批准与完成 — 确认条款，完成签约":{en:"Approval and completion — confirm terms and sign",ms:"Kelulusan dan selesai — sahkan terma dan tandatangan",zh:"Approve 与完成 — 确认条件，签 LO"},
"示例 Sample":{en:"Sample",ms:"Contoh"},
"同样降 0.4%，贷款越大，省得越多":{en:"The same 0.4% cut saves more on a bigger loan",ms:"Potongan 0.4% yang sama jimat lebih banyak pada pinjaman besar",zh:"同样降 0.4%，Loan 越大，省得越多"},
"贷款金额":{en:"Loan amount",ms:"Amaun pinjaman"},
"4.3% → 3.9% · 30 年":{en:"4.3% → 3.9% · 30 years",ms:"4.3% → 3.9% · 30 tahun"},
"每月少供":{en:"Less per month",ms:"Kurang sebulan"},
"全期少付利息":{en:"Less interest over the term",ms:"Kurang faedah sepanjang tempoh"},
"用这个例子试算 →":{en:"Try this example →",ms:"Cuba contoh ini →"},
"示例利率不是银行报价，只用来说明金额越大、差距越明显。实际利率与条款由银行决定。":{en:"Sample rates, not a bank quote — only to show that the gap widens as the amount grows. Real rates and terms are set by the bank.",ms:"Kadar contoh, bukan sebut harga bank — hanya untuk menunjukkan jurang melebar apabila amaun bertambah. Kadar dan syarat sebenar ditetapkan oleh bank."},
"WhatsApp · 示例 Sample":{en:"WhatsApp · Sample",ms:"WhatsApp · Contoh"},
"我自己的系统 · 示例 Sample":{en:"My own system · Sample",ms:"Sistem saya sendiri · Contoh"},
"案件编号":{en:"Case ref",ms:"Ruj. kes"},
"文件":{en:"Documents",ms:"Dokumen"},
"更新于":{en:"Updated",ms:"Dikemas kini"},
"刚刚":{en:"just now",ms:"sebentar tadi"},
"系统一更新，你就收到通知 — 不用问我进度":{en:"The system updates, you get told \u2014 no need to ask me where it is",ms:"Sistem dikemas kini, anda dimaklumkan \u2014 tak perlu tanya saya status"},
"内容分享 Content":{en:"Content",ms:"Kandungan"},
"平时也在Instagram分享房贷知识":{en:"I share home loan tips on Instagram",ms:"Saya kongsi tip loan rumah di Instagram",zh:"平时也在 Instagram 分享 Loan 知识"},
"不只是等你来问，我平时就在整理这些内容 — 可以先看看，了解我讲解事情的方式适不适合你。":{en:"Have a look first to see whether the way I explain things suits you.",ms:"Lihat dulu untuk tahu sama ada cara saya terangkan sesuai dengan anda."},
"DSR 超过多少，银行会拒你？":{en:"How high a DSR will a bank reject?",ms:"DSR berapa tinggi bank akan tolak?",zh:"DSR 超过多少，Bank 会 reject 你？"},
"MLTA vs MRTA，差别在哪？":{en:"MLTA vs MRTA: what's the difference?",ms:"MLTA vs MRTA: apa bezanya?"},
"买房要存多少钱？一张表看懂":{en:"How much to save before buying? One table",ms:"Berapa perlu simpan sebelum beli rumah? Satu jadual",zh:"买屋要存多少钱？一张表看懂"},
"CTOS 和 CCRIS 是什么？":{en:"What are CTOS and CCRIS?",ms:"Apa itu CTOS dan CCRIS?"},
"Instagram 看更多 →":{en:"More on Instagram →",ms:"Lagi di Instagram →"},
"Facebook 看更多 →":{en:"More on Facebook →",ms:"Lagi di Facebook →"},
"小红书 RedNote 看更多 →":{en:"More on RedNote →",ms:"Lagi di RedNote →"},
"你可能想先问。":{en:"Questions you might have.",ms:"Soalan yang mungkin anda ada."},
"先了解流程，再决定下一步。":{en:"Understand the process first, then decide the next step.",ms:"Faham proses dulu, kemudian tentukan langkah seterusnya."},
"还没选好房子，可以先咨询吗？":{en:"Can I ask before I've chosen a property?",ms:"Boleh tanya sebelum pilih rumah?",zh:"还没选好屋子，可以先问吗？"},
"可以先聊预算、预期月供和准备方向。计算器只是估算；实际可贷额度需要结合文件和银行审核。":{en:"Yes. We can talk about budget, expected instalments and how to prepare. The calculator is an estimate; how much you can borrow depends on your documents and the bank's review.",ms:"Boleh. Kita boleh bincang bajet, anggaran ansuran dan persediaan. Kalkulator hanya anggaran; jumlah sebenar bergantung pada dokumen dan semakan bank."},
"现在需要上传身份证或银行月结单吗？":{en:"Do I need to upload my IC or bank statements now?",ms:"Perlu muat naik IC atau penyata bank sekarang?",zh:"现在需要上传 IC 或 Bank statement 吗？"},
"不需要。初步咨询只需称呼、联系方式和想了解的项目。需要进一步评估时，再与 Michael 确认文件清单及提交方式。":{en:"No. A first chat needs only your name, contact and what you want to know. If we go further, Michael confirms the document list and how to send them.",ms:"Tidak. Perbualan awal hanya perlu nama, nombor dan apa yang anda nak tahu. Kalau teruskan, Michael akan sahkan senarai dokumen dan cara hantar."},
"较低月供，就代表贷款更便宜吗？":{en:"Does a lower instalment mean a cheaper loan?",ms:"Ansuran lebih rendah bermaksud loan lebih murah?"},
"不一定。延长年限可能降低月供但增加总利息；转贷还需计算前期费用与原贷款的相关成本。":{en:"Not always. A longer term can lower the instalment but raise total interest. For a refinance, upfront costs and the old loan's costs count too.",ms:"Tidak semestinya. Tempoh lebih panjang boleh kurangkan ansuran tapi tambah jumlah faedah. Untuk refinance, kos awal dan kos loan lama juga dikira.",zh:"不一定。年限拉长月供会低，但总利息可能更多；Refinance 还要算前期费用和旧 Loan 的成本。"},
"填完表格后，Michael 就会收到吗？":{en:"Does Michael receive the form once I fill it in?",ms:"Adakah Michael terima borang selepas saya isi?"},
"会。按下按钮后，你填写的资料会先保存给 Michael，再打开 WhatsApp。在 WhatsApp 内按发送，他能更快回复你。本站不会替你发送任何消息。":{en:"Yes. When you press the button, what you typed is saved for Michael first, then WhatsApp opens. Press send in WhatsApp and he can reply sooner. This site never sends a message for you.",ms:"Ya. Apabila anda tekan butang, maklumat anda disimpan untuk Michael dahulu, kemudian WhatsApp dibuka. Tekan hantar dalam WhatsApp supaya dia boleh balas lebih cepat. Laman ini tidak menghantar mesej bagi pihak anda."},
"另外 · OWNLLY 社区 Community":{en:"ALSO · OWNLLY COMMUNITY",ms:"JUGA · KOMUNITI OWNLLY"},
"加入 Ownlly 社区":{en:"Join the Ownlly community",ms:"Sertai komuniti Ownlly"},
"真实案例、新手提问、看房心得、防骗提醒。用 Google 登录，免费，不用填表。":{en:"Real cases, beginner questions, property viewing notes and scam alerts. Sign in with Google, free, no forms.",ms:"Kes sebenar, soalan pemula, catatan lihat rumah dan amaran scam. Log masuk dengan Google, percuma, tiada borang.",zh:"真实 Case、新手发问、看屋心得、防骗提醒。用 Google 登入，免费，不用填表。"},
"Real cases, beginner questions and scam alerts. Sign in with Google, free.":{zh:"Real cases, beginner questions and scam alerts. Sign in with Google, free.",en:" ",ms:" "},
"加入 Ownlly ↗":{en:"Join Ownlly ↗",ms:"Sertai Ownlly ↗"},
"手机扫码加入 · Scan to join":{en:"Scan to join",ms:"Imbas untuk sertai",zh:"手机 Scan 加入"},
"© 富二贷 · Michael Liang":{en:"© Fuerdai 富二贷 · Michael Liang",ms:"© Fuerdai 富二贷 · Michael Liang"},
"富二贷 · Michael Liang":{en:"Fuerdai 富二贷 · Michael Liang",ms:"Fuerdai 富二贷 · Michael Liang"},
"隐私政策":{en:"Privacy",ms:"Privasi"},
"使用条款":{en:"Terms",ms:"Terma"},
"电邮":{en:"Email",ms:"E-mel"},
"本网站提供一般资讯与估算工具，并非贷款批准、利率承诺或投资建议。所有贷款与保险的条款、利率、费用及批准结果，以各银行与保险公司的正式文件为准。我们不收取任何前期费用。":{en:"This site offers general information and estimation tools. It is not a loan approval, a rate promise or investment advice. All loan and insurance terms, rates, fees and approvals are as stated in each bank's and insurer's official documents. No upfront fees are charged.",ms:"Laman ini menyediakan maklumat umum dan alat anggaran. Ia bukan kelulusan loan, janji kadar atau nasihat pelaburan. Semua terma, kadar, yuran dan kelulusan loan dan insurans adalah seperti dalam dokumen rasmi bank dan penanggung insurans. Tiada yuran pendahuluan dikenakan."},
"← 返回服务项目":{en:"← Back to services",ms:"← Kembali ke perkhidmatan"},
"服务详情 Service":{en:"Service",ms:"Perkhidmatan"},
"买新房或二手房需要贷款？从选择合适的银行、计算DSR、准备文件到最终批准，整个流程我都会陪你走一遍，不会丢给你一个人处理。":{en:"Need a loan for a new or subsale home? From choosing the bank and working out your DSR to documents and approval, I walk you through the whole process.",ms:"Perlu loan untuk rumah baru atau subsale? Dari pilih bank dan kira DSR hingga dokumen dan kelulusan, saya bantu sepanjang proses.",zh:"买新屋或二手屋要 Loan？从选 Bank、算 DSR、准备文件到 Approve，整个过程我陪你走，不会丢你一个人。"},
"了解你的收入与需求":{en:"Understand your income and needs",ms:"Faham pendapatan dan keperluan anda"},
"清楚你的预算、DSR空间，理清适合的贷款额度。":{en:"Your budget, DSR room and a suitable loan amount.",ms:"Bajet, ruang DSR dan jumlah loan yang sesuai.",zh:"清楚你的预算、DSR 空间，算出适合的 Loan 额度。"},
"比较银行方案":{en:"Compare bank offers",ms:"Bandingkan tawaran bank"},
"从多间银行中挑出利率、条件最合适的一个。":{en:"Pick the bank with the best rate and terms for you.",ms:"Pilih bank dengan kadar dan terma terbaik untuk anda.",zh:"从几家 Bank 里挑利率、条件最适合的。"},
"准备文件，正式提交":{en:"Prepare documents and submit",ms:"Sedia dokumen dan hantar"},
"通过 Loan Connect 系统提交，进度可查询。":{en:"Submitted through Loan Connect, with trackable progress.",ms:"Dihantar melalui Loan Connect, kemajuan boleh disemak."},
"跟进至批准放款":{en:"Follow up to approval and disbursement",ms:"Susulan hingga kelulusan dan pengeluaran",zh:"跟进到 Approve 和 Disburse"},
"全程跟进银行审核，并解释结果与下一步；批准由银行决定。":{en:"I follow the bank's review and explain the result and next steps. Approval is the bank's decision.",ms:"Saya ikuti semakan bank dan terangkan keputusan serta langkah seterusnya. Kelulusan keputusan bank."},
"填资料，开始咨询 →":{en:"Fill in your details to start →",ms:"Isi maklumat untuk mula →"},
"利率降了、想套现、或想合并债务？转贷不是利率一降就该马上做，要先算清楚锁定期罚款、剩余年限、利率差，才知道划不划算。":{en:"Rates down, want to cash out or consolidate debt? Don't refinance just because rates dropped. Work out the lock-in penalty, remaining term and rate difference first.",ms:"Kadar turun, nak cash out atau gabung hutang? Jangan refinance hanya sebab kadar turun. Kira dulu penalti lock-in, baki tempoh dan beza kadar.",zh:"利率降了、想 Cash out、或想合并债务？不是利率一降就马上 Refinance，要先算清楚 Lock-in 罚款、剩下年限和利率差，才知道划不划算。"},
"检查现有贷款条款":{en:"Check your current loan terms",ms:"Semak terma loan semasa",zh:"检查现有 Loan 条件"},
"看清楚锁定期、罚款、剩余年限。":{en:"Lock-in, penalties and remaining term.",ms:"Lock-in, penalti dan baki tempoh.",zh:"看清楚 Lock-in、罚款、剩下年限。"},
"计算实际节省":{en:"Work out the real savings",ms:"Kira penjimatan sebenar"},
"用真实数字算出转贷后到底省多少。":{en:"Real numbers on how much you save after refinancing.",ms:"Angka sebenar berapa anda jimat selepas refinance.",zh:"用真实数字算 Refinance 之后到底省多少。"},
"比较新银行方案":{en:"Compare new bank offers",ms:"Bandingkan tawaran bank baru"},
"确认最适合你情况的转贷方案。":{en:"Choose the refinance offer that fits you best.",ms:"Pilih tawaran refinance yang paling sesuai.",zh:"确认最适合你的 Refinance 配套。"},
"提交并跟进批准":{en:"Submit and follow up to approval",ms:"Hantar dan susul hingga lulus",zh:"提交并跟进到 Approve"},
"处理文件，跟进到新贷款批准生效。":{en:"Paperwork handled until the new loan is approved and in force.",ms:"Dokumen diuruskan hingga loan baru diluluskan dan berkuat kuasa.",zh:"处理文件，跟进到新 Loan 批准生效。"},
"公务员专属贷款，流程跟银行贷款不一样，常见卡关点也不同。我熟悉整个流程，帮你整理文件、跟进审核。":{en:"A loan only for civil servants, with a different process and different sticking points from a bank loan. I know the process and help with documents and follow-up.",ms:"Pinjaman khas penjawat awam, prosesnya berbeza daripada loan bank. Saya biasa dengan proses ini dan bantu dokumen serta susulan."},
"确认资格与额度":{en:"Confirm eligibility and amount",ms:"Sahkan kelayakan dan jumlah"},
"了解你的LPPSA资格与可贷额度。":{en:"Your LPPSA eligibility and how much you can borrow.",ms:"Kelayakan LPPSA dan jumlah yang boleh dipinjam."},
"准备所需文件":{en:"Prepare the documents",ms:"Sedia dokumen"},
"列清楚清单，一次准备齐全，避免来回补件。":{en:"A clear list so everything is ready at once, with no back-and-forth.",ms:"Senarai jelas supaya semua siap sekali gus, tiada ulang-alik."},
"提交并跟进部门审批":{en:"Submit and follow the department's approval",ms:"Hantar dan susul kelulusan jabatan"},
"协调 Ketua 签批与文件流程。":{en:"Coordinate the Ketua's sign-off and the paperwork.",ms:"Selaras tandatangan Ketua dan aliran dokumen."},
"批准后安排签约":{en:"Arrange signing after approval",ms:"Atur tandatangan selepas lulus"},
"确认条款，完成最后手续。":{en:"Confirm the terms and complete the last steps.",ms:"Sahkan terma dan selesaikan langkah akhir."},
"我会按具体产品文件比较 MLTA 与 MRTA 的保额、保费、保障期与限制。现金价值、受益人及转让安排以保单条款为准。":{en:"I compare MLTA and MRTA from the actual product documents: sum covered, premium, term and limits. Cash value, beneficiaries and assignment follow the policy terms.",ms:"Saya bandingkan MLTA dan MRTA dari dokumen produk sebenar: jumlah, premium, tempoh dan had. Nilai tunai, penerima dan penyerahan ikut terma polisi."},
"了解贷款金额与保障需求":{en:"Understand the loan amount and cover needed",ms:"Faham jumlah loan dan perlindungan diperlukan"},
"确认需要多少保额、保障期。":{en:"How much cover and for how long.",ms:"Berapa perlindungan dan untuk berapa lama."},
"比较 MLTA 与 MRTA":{en:"Compare MLTA and MRTA",ms:"Bandingkan MLTA dan MRTA"},
"用真实数字对比两者的差别。":{en:"The difference, in real numbers.",ms:"Bezanya, dalam angka sebenar."},
"规划保额与受益人":{en:"Plan the cover and beneficiaries",ms:"Rancang perlindungan dan penerima"},
"确认受益人资料，避免理赔时出问题。":{en:"Get the beneficiary details right to avoid claim problems.",ms:"Pastikan maklumat penerima betul untuk elak masalah tuntutan."},
"提交投保":{en:"Submit the application",ms:"Hantar permohonan"},
"完成投保手续。":{en:"Complete the application.",ms:"Selesaikan permohonan."},
"LET’S TALK · 初步咨询":{en:"LET’S TALK",ms:"JOM BERBUAL"},
"你的下一步，":{en:"Your next step",ms:"Langkah seterusnya"},
"从聊聊开始。":{en:"starts with a chat.",ms:"bermula dengan berbual."},
"填好后打开 WhatsApp，确认并发送给 Michael。":{en:"Fill this in, then confirm and send it to Michael on WhatsApp.",ms:"Isi ini, kemudian sahkan dan hantar kepada Michael di WhatsApp."},
"怎么称呼你 Name":{en:"Your name",ms:"Nama anda"},
"想了解什么？":{en:"What would you like to know?",ms:"Apa yang anda nak tahu?"},
"按下按钮后，本站会先保存你填写的资料，再打开 WhatsApp。即使你没有在 WhatsApp 按发送，Michael 也可能依这些资料联系你。":{en:"When you press the button, this site first saves what you typed, then opens WhatsApp. Even if you do not press send in WhatsApp, Michael may contact you using these details.",ms:"Apabila anda tekan butang, laman ini simpan dahulu maklumat anda, kemudian buka WhatsApp. Walaupun anda tidak tekan hantar dalam WhatsApp, Michael mungkin menghubungi anda menggunakan maklumat ini."},
"打开 WhatsApp，确认后发送 ↗":{en:"Open WhatsApp to confirm and send ↗",ms:"Buka WhatsApp untuk sahkan dan hantar ↗"},
"暂时不需要身份证、收入或银行文件。":{en:"No IC, income or bank documents needed yet.",ms:"Belum perlu IC, pendapatan atau dokumen bank.",zh:"暂时不需要 IC、收入或 Bank 文件。"},
"你的称呼":{en:"Your name",ms:"Nama anda"}
  };
  for (var x in EXTRA) { if (T[x]) { for (var f in EXTRA[x]) T[x][f] = EXTRA[x][f]; } else T[x] = EXTRA[x]; }
  var TITLES = {zh:"Michael Liang · 富二贷 | 房贷与 Refinance", en:"Michael Liang · Fuerdai 富二贷 | Home Loans & Refinancing", ms:"Michael Liang · Fuerdai 富二贷 | Loan Rumah & Refinance"};

  var LANGS = ['zh', 'en', 'ms'];
  /* 15 Dec 2026: open in the visitor's own language. A phone set to Bahasa Melayu
     gets BM, one set to Chinese gets Chinese, everything else gets English — English
     stays the fallback, not the default. The moment someone presses a language button
     that choice is saved and wins on every later visit, detection included. */
  function fromDevice() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i]).toLowerCase();
      if (tag.indexOf('zh') === 0) return 'zh';
      if (tag.indexOf('ms') === 0) return 'ms';   // Bahasa Melayu; 'id' is not the same market
      if (tag.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }
  var cur = localStorage.getItem('pms.lang') || fromDevice();
  // the whole page is translated; the HTML text is the Chinese source and the dictionary key
  var SCOPE = '.skip-link, .announce, .nav-inner, section.hero, section.strip, .contact-dock, #tabbar, #compare, #protection, .consult-band, #services, #contact, #real-cases, .trust, #content, #faq, #community, footer.site, .svc-page, #quick-contact, .quick-panel, [id^="page-"], [id^="quick-"]';

  function translateNode(node, lang) {
    var raw = node.nodeValue;
    var key = raw.replace(/\s+/g, ' ').trim();
    if (!key) return;
    if (!node.__zh) node.__zh = raw;              // remember the original once
    var src = node.__zh.replace(/\s+/g, ' ').trim();
    var e = T[src];
    if (!e) return;
    // an entry may carry zh: a Malaysian-Chinese wording that replaces the source text
    var out = lang === 'zh' ? e.zh : e[lang];
    node.nodeValue = out ? node.__zh.replace(src, out) : node.__zh;
  }
  function walk(root, lang) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (x) { translateNode(x, lang); });
    root.querySelectorAll('[placeholder]').forEach(function (el) {
      if (!el.dataset.phZh) el.dataset.phZh = el.getAttribute('placeholder');
      var e = T[el.dataset.phZh];
      var ph = e && (lang === 'zh' ? e.zh : e[lang]);
      el.setAttribute('placeholder', ph || el.dataset.phZh);
    });
  }
  function apply(lang) {
    document.querySelectorAll(SCOPE).forEach(function (r) { walk(r, lang); });
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans-MY' : (lang === 'ms' ? 'ms-MY' : 'en-MY');
    if (TITLES[lang]) document.title = TITLES[lang];
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.lang === lang);
    });
  }
  window.applyI18n = function () { apply(cur); };
  window.setLang = function (lang) {
    if (LANGS.indexOf(lang) < 0) return;
    cur = lang; localStorage.setItem('pms.lang', lang); apply(lang);
    if (window.__protRedraw) window.__protRedraw();
    if (window.__compareRedraw) window.__compareRedraw();
    if (window.__demoRedraw) window.__demoRedraw();
  };
  function initialApply() {
    apply(cur);
    if (window.__compareRedraw) window.__compareRedraw();
  }
  document.addEventListener('DOMContentLoaded', initialApply);
  if (document.readyState !== 'loading') initialApply();
})();
