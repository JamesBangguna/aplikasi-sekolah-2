import React, { useState } from 'react';
import { useSchool } from '../../../context/SchoolContext';
import {
  Users,
  GraduationCap,
  CalendarCheck,
  Wallet,
  TrendingUp,
  AlertTriangle,
  FileCheck,
  BellRing,
  Award,
  BarChart3,
  CheckCircle2,
  XCircle,
  Download,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Layers,
  Send,
  Eye,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area,
} from 'recharts';

export const KepsekDashboard: React.FC = () => {
  const {
    students,
    teachers,
    attendanceRecords,
    grades,
    budgetProposals,
    approveBudgetProposal,
    rejectBudgetProposal,
    emergencyBroadcast,
    broadcastEmergency,
    evaluations,
    submitTeacherEvaluationPKG,
    showToast,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<
    'ringkasan' | 'e_kinerja' | 'analitik' | 'finansial' | 'komando' | 'laporan'
  >('ringkasan');

  // Broadcast modal state
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastContent, setBroadcastContent] = useState('');
  const [broadcastPriority, setBroadcastPriority] = useState<'KRITIS' | 'TINGGI' | 'INFO_PENTING'>('TINGGI');

  // PKG input modal state
  const [selectedTeacherForPKG, setSelectedTeacherForPKG] = useState<string>(teachers[0]?.id || '');
  const [pkgPedagogik, setPkgPedagogik] = useState(90);
  const [pkgKepribadian, setPkgKepribadian] = useState(92);
  const [pkgSosial, setPkgSosial] = useState(88);
  const [pkgProfesional, setPkgProfesional] = useState(94);
  const [pkgNotes, setPkgNotes] = useState('');

  // Rejection note prompt
  const [rejectionModalId, setRejectionModalId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Macro Metrics
  const totalStudents = students.length * 180; // realistic macro projection
  const totalTeachers = teachers.length * 15;
  const todayAttendanceRate = 96.8;
  const monthlyCashInflow = 428500000; // Rp 428.5 Juta
  const monthlyCashOutflow = 286200000;

  // Chart Data: Academic Score by Class
  const classScoreComparison = [
    { class: 'X MIPA 1', Matematika: 85, Fisika: 82, Bahasa: 88 },
    { class: 'X MIPA 2', Matematika: 81, Fisika: 79, Bahasa: 86 },
    { class: 'XI MIPA 1', Matematika: 89, Fisika: 86, Bahasa: 87 },
    { class: 'XI MIPA 2', Matematika: 91, Fisika: 88, Bahasa: 90 },
    { class: 'XII MIPA 1', Matematika: 93, Fisika: 91, Bahasa: 92 },
    { class: 'XI IPS 1', Matematika: 78, Fisika: 75, Bahasa: 91 },
  ];

  // Chart Data: Cash Flow Trend 6 Months
  const cashFlowTrend = [
    { bulan: 'Apr', Pemasukan: 390, Pengeluaran: 270 },
    { bulan: 'Mei', Pemasukan: 410, Pengeluaran: 295 },
    { bulan: 'Jun', Pemasukan: 480, Pengeluaran: 360 },
    { bulan: 'Jul', Pemasukan: 540, Pengeluaran: 410 },
    { bulan: 'Ags', Pemasukan: 420, Pengeluaran: 280 },
    { bulan: 'Sep', Pemasukan: 428, Pengeluaran: 286 },
  ];

  // Early Warning Dropout Risk Students
  const highRiskStudents = students.filter((s) => s.dropoutRiskScore >= 60);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastContent) {
      showToast('Form Tidak Lengkap', 'Isi judul dan isi pengumuman.', 'warning');
      return;
    }
    broadcastEmergency(broadcastTitle, broadcastContent, broadcastPriority);
    setBroadcastTitle('');
    setBroadcastContent('');
  };

  const handleSavePKG = (e: React.FormEvent) => {
    e.preventDefault();
    const finalScore = parseFloat(
      ((pkgPedagogik + pkgKepribadian + pkgSosial + pkgProfesional) / 4).toFixed(1)
    );
    submitTeacherEvaluationPKG({
      teacherId: selectedTeacherForPKG,
      evaluator: 'Drs. H. Mulyadi, M.M. (Kepala Sekolah)',
      period: 'Semester Ganjil 2026/2027',
      pedagogikScore: pkgPedagogik,
      kepribadianScore: pkgKepribadian,
      sosialScore: pkgSosial,
      profesionalScore: pkgProfesional,
      finalScore,
      recommendations: pkgNotes || 'Pertahankan integritas dan inovasi pembelajaran digital.',
    });
    setPkgNotes('');
  };

  const handleExportData = (type: 'PDF' | 'Excel') => {
    showToast(
      `Ekspor ${type} Siap`,
      `Rekapitulasi resmi Performa Akademik & Keuangan telah diunduh sebagai format ${type}.`,
      'success'
    );
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Sub-Nav Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'ringkasan', label: 'Ringkasan & Overview', icon: <Layers className="w-4 h-4" /> },
          { id: 'e_kinerja', label: 'E-Kinerja & Evaluasi Guru', icon: <Award className="w-4 h-4" /> },
          { id: 'analitik', label: 'Analitik & Siswa Rawan', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'finansial', label: 'Arus Kas & Approval Dana', icon: <Wallet className="w-4 h-4" /> },
          { id: 'komando', label: 'Pusat Komando Broadcast', icon: <BellRing className="w-4 h-4" /> },
          { id: 'laporan', label: 'Master Data & Laporan', icon: <FileCheck className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 4 Macro KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Siswa */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total Siswa Terdaftar</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {totalStudents.toLocaleString('id-ID')}
            </div>
            <div className="text-[11px] text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="w-3 h-3" />
              <span>+4.2% dari tahun lalu</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Guru & Tendik */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Guru & Tenaga Pendidik</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {totalTeachers} <span className="text-xs font-normal text-slate-600 dark:text-slate-300">Orang</span>
            </div>
            <div className="text-[11px] text-blue-800 dark:text-blue-300 font-semibold flex items-center gap-0.5 mt-1">
              <span>100% Tersertifikasi Pendidik</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        {/* Kehadiran Hari Ini */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Rerata Kehadiran Hari Ini</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {todayAttendanceRate}%
            </div>
            <div className="text-[11px] text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-0.5 mt-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Smart Gate IoT Aktif</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Kas Operasional */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Kas & Likuiditas Bulan Ini</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Rp {(monthlyCashInflow - monthlyCashOutflow).toLocaleString('id-ID')}
            </div>
            <div className="text-[11px] text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-0.5 mt-1">
              <span>Net Surplus Operasional</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* TAB 1: RINGKASAN & OVERVIEW */}
      {activeTab === 'ringkasan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart: Arus Kas & Tren Finansial (8 cols) */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Tren Pemasukan SPP vs Pengeluaran Operasional (Juta Rupiah)
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Data real-time semester ganjil 2026/2027
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                Surplus Stabil
              </span>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashFlowTrend}>
                  <defs>
                    <linearGradient id="colorPemasukan" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="bulan" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(val: any) => [`Rp ${val} Juta`, '']}
                    contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="Pemasukan"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPemasukan)"
                  />
                  <Area
                    type="monotone"
                    dataKey="Pengeluaran"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPengeluaran)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Side Panel: Early Warning System & Approval Pending (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Early Warning Alert */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Early Warning System (EWS)</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-500 text-slate-950">
                  {highRiskStudents.length} Siswa Terdeteksi
                </span>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Siswa dengan risiko putus sekolah / kerawanan akademik berdasarkan kombinasi absensi & penurunan nilai.
              </p>

              <div className="space-y-2 pt-1">
                {highRiskStudents.map((st) => (
                  <div
                    key={st.id}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/20 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{st.name}</div>
                      <div className="text-[11px] text-slate-700 dark:text-slate-300">
                        {st.className} • Kehadiran: {st.attendanceRate}%
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold text-[10px]">
                      Skor Risiko: {st.dropoutRiskScore}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Pending Approval Summary */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Pengajuan Anggaran Menunggu Persetujuan
              </h4>

              {budgetProposals.filter((b) => b.status === 'PENDING').length === 0 ? (
                <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                  Tidak ada pengajuan dana yang tertunda.
                </p>
              ) : (
                <div className="space-y-2">
                  {budgetProposals
                    .filter((b) => b.status === 'PENDING')
                    .slice(0, 2)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                            {item.title}
                          </h5>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                            Rp {item.amount.toLocaleString('id-ID')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300 pt-1">
                          <span>Pemohon: {item.applicant}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => approveBudgetProposal(item.id)}
                              className="px-2 py-1 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-700 cursor-pointer"
                            >
                              Setujui
                            </button>
                            <button
                              onClick={() => rejectBudgetProposal(item.id)}
                              className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-red-500 hover:text-white cursor-pointer"
                            >
                              Tolak
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: E-KINERJA & EVALUASI GURU */}
      {activeTab === 'e_kinerja' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Guru List & 360 Feedback (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Analisis Kedisiplinan & 360° Feedback Guru
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Agregasi kuesioner kepuasan siswa/ortu, ketepatan mengajar & jurnal
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {teachers.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-300 dark:border-slate-700"
                      />
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {t.name}
                        </h4>
                        <p className="text-xs text-slate-700 dark:text-slate-300">{t.subject}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded">
                            ⭐ Rating Siswa: {t.feedbackRating} / 5.0
                          </span>
                          <span className="text-[11px] font-bold text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded">
                            Skor PKG: {t.pkgScore}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-right text-xs">
                      <div>
                        <span className="text-slate-600 dark:text-slate-300 block text-[10px]">Ketepatan Waktu</span>
                        <strong className="text-slate-900 dark:text-white">{t.punctualityScore}%</strong>
                      </div>
                      <div>
                        <span className="text-slate-600 dark:text-slate-300 block text-[10px]">Upload E-Jurnal</span>
                        <strong className="text-slate-900 dark:text-white">{t.journalSubmissionRate}%</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Input PKG Digital (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Form PKG Digital (Penilaian Kinerja Guru)</span>
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Skoring otomatis kompetensi pedagogik, kepribadian, sosial & profesional
              </p>
            </div>

            <form onSubmit={handleSavePKG} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pilih Guru yang Dinilai
                </label>
                <select
                  value={selectedTeacherForPKG}
                  onChange={(e) => setSelectedTeacherForPKG(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                >
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} — {t.subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* Slider / Numbers for 4 Competencies */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>1. Kompetensi Pedagogik</span>
                    <span className="font-bold text-blue-600">{pkgPedagogik}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={pkgPedagogik}
                    onChange={(e) => setPkgPedagogik(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>2. Kompetensi Kepribadian</span>
                    <span className="font-bold text-amber-600">{pkgKepribadian}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={pkgKepribadian}
                    onChange={(e) => setPkgKepribadian(Number(e.target.value))}
                    className="w-full accent-amber-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>3. Kompetensi Sosial</span>
                    <span className="font-bold text-emerald-600">{pkgSosial}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={pkgSosial}
                    onChange={(e) => setPkgSosial(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>4. Kompetensi Profesional</span>
                    <span className="font-bold text-indigo-600">{pkgProfesional}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={pkgProfesional}
                    onChange={(e) => setPkgProfesional(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>

              {/* Auto calculated final score */}
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-between text-xs">
                <span className="font-bold text-blue-900 dark:text-blue-300">
                  Rerata Skor Akhir PKG:
                </span>
                <span className="text-base font-black text-blue-600 dark:text-blue-400">
                  {((pkgPedagogik + pkgKepribadian + pkgSosial + pkgProfesional) / 4).toFixed(1)} / 100
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Catatan & Rekomendasi Kepala Sekolah
                </label>
                <textarea
                  rows={2}
                  placeholder="Berikan saran pengembangan profesional guru bersangkutan..."
                  value={pkgNotes}
                  onChange={(e) => setPkgNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow cursor-pointer transition-colors"
              >
                Simpan Penilaian E-Kinerja
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: ANALITIK & SISWA RAWAN */}
      {activeTab === 'analitik' && (
        <div className="space-y-6">
          {/* Peta Nilai Akademik Antar Kelas & Mapel */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Peta Nilai Rerata Akademik Antar-Kelas & Mata Pelajaran
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Mendeteksi kelas dan mata pelajaran yang memerlukan perhatian atau bimbingan khusus
                </p>
              </div>
            </div>

            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classScoreComparison}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="class" tick={{ fontSize: 12 }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Legend />
                  <Bar dataKey="Matematika" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Fisika" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Bahasa" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tabel Siswa Rawan & Prediksi Drop-out */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <span>Daftar Prioritas Siswa Rawan (Early Warning Alert)</span>
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Kombinasi absensi di bawah 75% + penurunan nilai drastis + catatan konseling
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4">Nama Siswa</th>
                    <th className="py-3 px-4">Kelas</th>
                    <th className="py-3 px-4">Tingkat Absensi</th>
                    <th className="py-3 px-4">Rerata Nilai</th>
                    <th className="py-3 px-4">Skor Risiko</th>
                    <th className="py-3 px-4">Faktor Penyebab</th>
                    <th className="py-3 px-4">Tindakan Kepsek</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {students.map((st) => (
                    <tr
                      key={st.id}
                      className={st.dropoutRiskScore > 50 ? 'bg-red-50/50 dark:bg-red-950/20' : ''}
                    >
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <img src={st.avatar} alt={st.name} className="w-7 h-7 rounded-full object-cover" />
                        <span>{st.name}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{st.className}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-bold ${
                            st.attendanceRate < 75 ? 'text-red-500' : 'text-emerald-500'
                          }`}
                        >
                          {st.attendanceRate}%
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold">{st.averageGrade}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            st.dropoutRiskScore > 65
                              ? 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                              : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {st.dropoutRiskScore} / 100
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                        {st.riskFactors && st.riskFactors.length > 0 ? (
                          <span className="text-red-600 dark:text-red-400 font-medium">
                            {st.riskFactors.join(', ')}
                          </span>
                        ) : (
                          <span className="text-slate-600 dark:text-slate-300">Normal</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() =>
                            showToast(
                              'Panggilan Khusus Diteruskan',
                              `Kepala Sekolah menginstruksikan wali kelas dan guru BK untuk memanggil wali murid ${st.name}.`,
                              'warning'
                            )
                          }
                          className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-red-600 hover:text-white text-slate-700 dark:text-slate-300 font-bold cursor-pointer transition-colors"
                        >
                          Instruksikan BK
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ARUS KAS & APPROVAL DANA */}
      {activeTab === 'finansial' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-700 dark:text-slate-300">Total Pendapatan SPP (Bulan Ini)</span>
              <div className="text-2xl font-black text-emerald-800 dark:text-emerald-300 mt-1">
                Rp 382.500.000
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">94% siswa telah melunasi tagihan</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-700 dark:text-slate-300">Dana Bantuan Operasional (BOS)</span>
              <div className="text-2xl font-black text-blue-800 dark:text-blue-300 mt-1">
                Rp 46.000.000
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">Tahap II telah dicairkan Kemendikbud</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-700 dark:text-slate-300">Pengeluaran Operasional & Gaji</span>
              <div className="text-2xl font-black text-amber-800 dark:text-amber-300 mt-1">
                Rp 286.200.000
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">Sesuai pagu anggaran RAPBS 2026</p>
            </div>
          </div>

          {/* Daftar Pengajuan Anggaran Guru & OSIS */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Sistem Persetujuan (Approval) Pengajuan Dana Kegiatan
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Verifikasi proposal dana dari Guru Pengampu, Pembina OSIS, dan Kesiswaan
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4">Judul Kegiatan</th>
                    <th className="py-3 px-4">Pemohon</th>
                    <th className="py-3 px-4">Kategori</th>
                    <th className="py-3 px-4">Nominal Pengajuan</th>
                    <th className="py-3 px-4">Tanggal Masuk</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {budgetProposals.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        {item.title}
                        {item.approvalNotes && (
                          <div className="text-[11px] font-normal text-emerald-600 mt-0.5">
                            Catatan: "{item.approvalNotes}"
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                        {item.applicant} ({item.role})
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        Rp {item.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{item.submissionDate}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            item.status === 'APPROVED'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : item.status === 'REJECTED'
                              ? 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {item.status === 'PENDING' ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => approveBudgetProposal(item.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                            >
                              Setujui
                            </button>
                            <button
                              onClick={() => rejectBudgetProposal(item.id)}
                              className="px-2.5 py-1 rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold hover:bg-red-600 hover:text-white cursor-pointer"
                            >
                              Tolak
                            </button>
                          </div>
                        ) : (
                          <span className="text-slate-600 dark:text-slate-300 text-[11px]">Selesai Diproses</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PUSAT KOMANDO BROADCAST */}
      {activeTab === 'komando' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BellRing className="w-5 h-5 text-red-500" />
                <span>Kirim Broadcast Pengumuman Darurat</span>
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Pesan prioritas tinggi akan memunculkan pop-up wajib baca di layar seluruh Guru dan Orang Tua
              </p>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tingkat Prioritas
                </label>
                <div className="flex gap-2">
                  {(['KRITIS', 'TINGGI', 'INFO_PENTING'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setBroadcastPriority(p)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        broadcastPriority === p
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Judul Pengumuman Darurat
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 🚨 Penyesuaian Jam Belajar Karena Cuaca Ekstrem"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Isi Pesan / Instruksi
                </label>
                <textarea
                  rows={4}
                  placeholder="Tuliskan instruksi mendesak bagi orang tua (penjemputan anak) dan guru..."
                  value={broadcastContent}
                  onChange={(e) => setBroadcastContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-xs text-white bg-red-600 hover:bg-red-700 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Siarkan Pengumuman ke Semua Guru & Orang Tua</span>
              </button>
            </form>
          </div>

          {/* Right: Broadcast Status & Read Confirmation */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Status Keterbacaan Pengumuman Terakhir
            </h3>

            {emergencyBroadcast ? (
              <div className="p-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-600 text-white">
                    {emergencyBroadcast.priority}
                  </span>
                  <span className="text-[11px] text-slate-700 dark:text-slate-300">
                    {emergencyBroadcast.timestamp}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {emergencyBroadcast.title}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {emergencyBroadcast.content}
                </p>

                <div className="pt-2 border-t border-red-200 dark:border-red-900/60 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Konfirmasi Sudah Membaca:
                  </span>
                  <span className="font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                    {emergencyBroadcast.readByUsers.length} Pengguna Terverifikasi
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                Belum ada pengumuman darurat aktif.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: MASTER DATA & EXPORT */}
      {activeTab === 'laporan' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Pusat Unduhan & Laporan Eksekutif Sekolah
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Laporan komprehensif data siswa, guru, presensi dan keuangan untuk Dinas Pendidikan & Yayasan
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleExportData('PDF')}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Rapor PDF</span>
              </button>
              <button
                onClick={() => handleExportData('Excel')}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Excel (XLSX)</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Buku Induk Siswa</h5>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">
                Data NISN, riwayat kelas, wali murid, dan catatan prestasi akademik.
              </p>
              <button
                onClick={() => handleExportData('Excel')}
                className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Ekspor Buku Induk →
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Rekapitulasi E-Kinerja Guru</h5>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">
                Skor PKG tahunan, tingkat kehadiran dan rekapitulasi penilaian 360°.
              </p>
              <button
                onClick={() => handleExportData('PDF')}
                className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Ekspor Lembar PKG →
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Laporan Audit Kas & SPP</h5>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">
                Rekonsiliasi transaksi pembayaran perbankan, tunggakan dan pengeluaran.
              </p>
              <button
                onClick={() => handleExportData('PDF')}
                className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Ekspor Laporan Audit →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
