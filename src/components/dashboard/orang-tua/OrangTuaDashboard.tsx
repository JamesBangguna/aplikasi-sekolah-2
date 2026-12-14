import React, { useState, useEffect } from 'react';
import { useSchool } from '../../../context/SchoolContext';
import {
  CalendarCheck,
  TrendingUp,
  CreditCard,
  MessageSquare,
  Coffee,
  CheckCircle2,
  Clock,
  Send,
  Upload,
  Download,
  AlertCircle,
  FileText,
  Calendar,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  ArrowRight,
  QrCode,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

export const OrangTuaDashboard: React.FC = () => {
  const {
    students,
    attendanceRecords,
    grades,
    tuitionBills,
    payTuitionOnline,
    parentMessages,
    sendParentMessage,
    canteenAccount,
    topUpCanteenBalance,
    updateDailySpendingLimit,
    anecdoteCases,
    respondToAnecdoteCase,
    showToast,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<
    'presensi' | 'akademik' | 'penghubung' | 'keuangan' | 'canteen' | 'agenda'
  >('presensi');

  // Currently viewing student (Child)
  const child = students[0]; // e.g. Rizky Pratama

  // Attendance for child
  const todayDateStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendanceRecords.find(
    (r) => r.studentId === child?.id && r.date === todayDateStr
  );

  // Form states
  const [permissionType, setPermissionType] = useState<'SAKIT' | 'IZIN'>('SAKIT');
  const [permissionReason, setPermissionReason] = useState('');

  // Parent Message Chat
  const [chatInput, setChatInput] = useState('');

  // Payment simulator state
  const [payingBillId, setPayingBillId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'VA_BCA' | 'VA_MANDIRI'>('QRIS');
  const [showReceiptBillId, setShowReceiptBillId] = useState<string | null>(null);

  // Canteen limit state
  const [canteenTopUpAmount, setCanteenTopUpAmount] = useState<number>(50000);
  const [spendingLimitInput, setSpendingLimitInput] = useState<number>(
    canteenAccount?.dailyLimit ?? 35000
  );

  useEffect(() => {
    if (canteenAccount?.dailyLimit !== undefined) {
      setSpendingLimitInput(canteenAccount.dailyLimit);
    }
  }, [canteenAccount?.dailyLimit]);

  // Parent response for case counseling
  const [caseResponseText, setCaseResponseText] = useState('');
  const childCases = anecdoteCases.filter((c) => c.studentId === child?.id);

  // Chart data: Child grades progression
  const academicTrend = [
    { period: 'Kuis 1', Matematika: 85, Fisika: 80, Bahasa: 90 },
    { period: 'Tugas 1', Matematika: 90, Fisika: 82, Bahasa: 88 },
    { period: 'PTS', Matematika: 92, Fisika: 88, Bahasa: 94 },
    { period: 'Tugas 2', Matematika: 88, Fisika: 85, Bahasa: 92 },
    { period: 'Kuis 2', Matematika: 94, Fisika: 91, Bahasa: 95 },
  ];

  const handleSendPermit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!permissionReason) {
      showToast('Isi Keterangan', 'Tuliskan alasan izin/sakit siswa.', 'warning');
      return;
    }
    showToast(
      'Surat Izin Terkirim',
      `Pengajuan ${permissionType} untuk ${child?.name || 'Siswa'} telah diterima dan diteruskan ke Wali Kelas.`,
      'success'
    );
    setPermissionReason('');
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendParentMessage(chatInput);
    setChatInput('');
  };

  const handleProcessPayment = (billId: string) => {
    payTuitionOnline(billId, paymentMethod);
    setPayingBillId(null);
    setShowReceiptBillId(billId);
  };

  return (
    <div className="space-y-6">
      {/* Child Profile & Peace-of-Mind Hero Status Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center gap-4 z-10">
          <img
            src={child?.avatar}
            alt={child?.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white/50 shadow-md"
          />
          <div>
            <span className="text-xs font-semibold text-emerald-100 uppercase tracking-wider block">
              PORTAL ORANG TUA / WALI MURID
            </span>
            <h2 className="text-xl sm:text-2xl font-black">{child?.name}</h2>
            <p className="text-xs text-emerald-100 mt-0.5">
              Kelas {child?.className} • NISN: {child?.nisn} • Wali Kelas: Budi Santoso, M.Pd.
            </p>
          </div>
        </div>

        {/* Big Peace of Mind Status Badge */}
        <div className="bg-white/15 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3 z-10 shrink-0">
          <div className="w-12 h-12 rounded-xl bg-white text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider">
              Status Kehadiran Gerbang Hari Ini
            </div>
            <div className="text-sm font-black text-white">
              {todayAttendance?.status === 'HADIR' ? (
                <span>Sudah di Sekolah (Pk {todayAttendance.checkInTime || '06.45'} WIB)</span>
              ) : todayAttendance?.status === 'SAKIT' ? (
                <span>Keterangan Sakit Terverifikasi</span>
              ) : todayAttendance?.status === 'IZIN' ? (
                <span>Keterangan Izin Terverifikasi</span>
              ) : (
                <span>Belum Melakukan Presensi</span>
              )}
            </div>
            <span className="text-[10px] text-emerald-100 block">
              RFID Smart Gate Gatehouse A
            </span>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'presensi', label: 'Presensi & Surat Izin', icon: <CalendarCheck className="w-4 h-4" /> },
          { id: 'akademik', label: 'Nilai & Perkembangan', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'penghubung', label: 'Buku Penghubung Guru', icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'keuangan', label: 'Tagihan SPP & Kuitansi', icon: <CreditCard className="w-4 h-4" /> },
          { id: 'canteen', label: 'Smart Canteen Anak', icon: <Coffee className="w-4 h-4" /> },
          { id: 'agenda', label: 'Kalender Agenda', icon: <Calendar className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PRESENSI & SURAT IZIN ONLINE */}
      {activeTab === 'presensi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Kehadiran Detail (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Rekapitulasi Kehadiran Semester Ini
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Tingkat Kehadiran: <strong className="text-emerald-600">{child?.attendanceRate}%</strong> (Sangat Baik)
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {attendanceRecords
                .filter((r) => r.studentId === child?.id)
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          Tanggal: {item.date}
                        </div>
                        <div className="text-[11px] text-slate-700 dark:text-slate-300">
                          Masuk: {item.checkInTime || '-'} • Pulang: {item.checkOutTime || '15:15'} WIB
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status === 'HADIR'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Form Pengajuan Izin/Sakit Online (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-500" />
                <span>Pengajuan Izin / Sakit Online</span>
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Kirim surat dokter atau pemberitahuan izin langsung ke Wali Kelas
              </p>
            </div>

            <form onSubmit={handleSendPermit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Kategori
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPermissionType('SAKIT')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      permissionType === 'SAKIT'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Sakit (Surat Dokter)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPermissionType('IZIN')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      permissionType === 'IZIN'
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Izin Keperluan Keluarga
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Keterangan / Alasan Tidak Masuk *
                </label>
                <textarea
                  rows={3}
                  placeholder="Contoh: Demam tinggi sejak tadi malam, sedang istirahat dokter..."
                  value={permissionReason}
                  onChange={(e) => setPermissionReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              {/* Upload Foto Surat Dokter / Bukti */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Lampiran Foto Surat (Opsional)
                </label>
                <div className="p-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center hover:border-emerald-500 cursor-pointer">
                  <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 block">
                    Klik untuk melampirkan foto surat dokter (JPG/PNG)
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow cursor-pointer transition-colors"
              >
                Kirim Surat ke Wali Kelas
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: AKADEMIK & CATATAN GURU */}
      {activeTab === 'akademik' && (
        <div className="space-y-6">
          {/* Chart Tren Nilai */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Grafik Tren Capaian Nilai Siswa (Semester Ganjil 2026/2027)
            </h3>
            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={academicTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="period" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="Matematika"
                    stroke="#2563eb"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Fisika"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Bahasa"
                    stroke="#10b981"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Nilai Detail & Deskripsi Capaian */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Rincian Nilai & Ulasan Guru Pengampu
            </h3>
            <div className="space-y-3">
              {grades.map((g) => (
                <div
                  key={g.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      {g.subject} • {g.category}
                    </span>
                    <span className="text-base font-black text-emerald-600">{g.score}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                    "{g.competencyDescription}"
                  </p>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300 pt-1">
                    Dinilai pada: {g.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Triangulasi Kasus Konseling (Jika Ada) */}
          {childCases.length > 0 && (
            <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                <span>Catatan Perkembangan / Konseling dari Sekolah</span>
              </h3>

              {childCases.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-amber-500/30 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                      Tipe: {c.type} (Tingkat: {c.severity})
                    </span>
                    <span className="text-[10px] text-slate-700 dark:text-slate-300">{c.date}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{c.description}</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>Tindakan Sekolah:</strong> {c.actionTaken}
                  </p>

                  {/* Form Balasan Orang Tua */}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      Respon Orang Tua:
                    </label>
                    {c.parentResponse ? (
                      <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs">
                        "{c.parentResponse}"
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Tuliskan tanggapan Anda untuk guru BK..."
                          value={caseResponseText}
                          onChange={(e) => setCaseResponseText(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
                        />
                        <button
                          onClick={() => {
                            if (!caseResponseText) return;
                            respondToAnecdoteCase(c.id, caseResponseText);
                            setCaseResponseText('');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 cursor-pointer"
                        >
                          Kirim Balasan
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BUKU PENGHUBUNG DIGITAL (2-WAY CHAT) */}
      {activeTab === 'penghubung' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-500" />
                <span>Buku Penghubung Digital — Chat Wali Kelas</span>
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Komunikasi langsung 2-arah dengan Budi Santoso, M.Pd. (Wali Kelas XI MIPA 1)
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Online
            </span>
          </div>

          {/* Chat Messages Log */}
          <div className="space-y-3 min-h-[220px] max-h-[350px] overflow-y-auto p-2">
            {(parentMessages || []).map((msg) => {
              const isFromParent = msg.senderRole === 'ORANG_TUA';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isFromParent ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-md p-3 rounded-2xl text-xs space-y-1 ${
                      isFromParent
                        ? 'bg-emerald-600 text-white rounded-br-none'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-[10px] opacity-80">{msg.senderName}</div>
                    <p>{msg.message}</p>
                    <div className="flex items-center justify-end gap-1 text-[9px] opacity-75">
                      <span>{msg.timestamp}</span>
                      {isFromParent && (
                        <span>{msg.isReadByTeacher ? '✓✓ Dibaca' : '✓ Terkirim'}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSendChatMessage} className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="Tuliskan pesan konsultasi atau pertanyaan untuk wali kelas..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Kirim</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: LAYANAN KEUANGAN TERPADU & SPP */}
      {activeTab === 'keuangan' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-500" />
                  <span>Daftar Tagihan SPP & Biaya Pendidikan</span>
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Pembayaran instan online via QRIS, Virtual Account BCA, dan Mandiri
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {(tuitionBills || []).map((bill) => (
                <div
                  key={bill.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {bill.month}
                      </h4>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          bill.status === 'LUNAS'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                            : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                        }`}
                      >
                        {bill.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      Jatuh Tempo: 10 {bill.month.split(' ')[0]} 2026
                    </p>
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      Rp {bill.amount.toLocaleString('id-ID')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {bill.status === 'BELUM_BAYAR' ? (
                      <button
                        onClick={() => setPayingBillId(bill.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow cursor-pointer transition-colors"
                      >
                        Bayar Online Sekarang
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowReceiptBillId(bill.id)}
                        className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-300 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Kuitansi Resmi (Barcode)</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Modal Simulator */}
          {payingBillId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Pilih Metode Pembayaran SPP
                  </h4>
                  <button
                    onClick={() => setPayingBillId(null)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-2">
                  {[
                    { id: 'QRIS', label: 'QRIS (Semua E-Wallet / Bank)', fee: 'Gratis' },
                    { id: 'VA_BCA', label: 'BCA Virtual Account', fee: 'Gratis' },
                    { id: 'VA_MANDIRI', label: 'Mandiri Virtual Account', fee: 'Gratis' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer ${
                        paymentMethod === m.id
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-bold'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span>{m.label}</span>
                      <span className="text-[10px] text-slate-700 dark:text-slate-300">{m.fee}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'QRIS' && (
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center space-y-2">
                    <div className="w-36 h-36 bg-white p-2 rounded-xl mx-auto shadow flex items-center justify-center border">
                      <QrCode className="w-28 h-28 text-slate-900" />
                    </div>
                    <span className="text-[11px] text-slate-700 dark:text-slate-300 block">
                      Pindai QRIS resmi SMA Nusantara Unggul
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayingBillId(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => handleProcessPayment(payingBillId)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow cursor-pointer"
                  >
                    Simulasikan Sukses Bayar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Official Barcode Receipt Modal */}
          {showReceiptBillId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-2xl space-y-4">
                <div className="text-center pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 mx-auto mb-2 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    KUITANSI RESMI PEMBAYARAN SPP
                  </h4>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300">
                    No. Transaksi: INV-NU-202609-{showReceiptBillId}
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-700 dark:text-slate-300">Nama Siswa:</span>
                    <strong className="text-slate-900 dark:text-white">{child?.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700 dark:text-slate-300">Kelas / NISN:</span>
                    <span>{child?.className} / {child?.nisn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700 dark:text-slate-300">Jumlah Terbayar:</span>
                    <strong className="text-emerald-800 dark:text-emerald-300 font-black">
                      Rp 750.000 (Lunas)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700 dark:text-slate-300">Waktu Bayar:</span>
                    <span>{new Date().toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {/* Simulated Digital Security Barcode */}
                <div className="pt-2 text-center border-t border-slate-200 dark:border-slate-800">
                  <div className="font-mono text-xs tracking-widest bg-slate-100 dark:bg-slate-800 p-2 rounded-lg text-slate-700 dark:text-slate-300">
                    ||| | ||||| || |||||| | |||||| || |
                  </div>
                  <span className="text-[10px] text-slate-600 dark:text-slate-300 mt-1 block">
                    Tervalidasi Digital Signature Kemendikbud & Bank Indonesia
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowReceiptBillId(null)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 cursor-pointer"
                >
                  Tutup Kuitansi
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: SMART CANTEEN (OPSIONAL TAPI KEREN) */}
      {activeTab === 'canteen' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Coffee className="w-5 h-5 text-amber-500" />
              <span>Smart Canteen & Batas Uang Saku</span>
            </h3>

            {/* Current Balance */}
            <div className="p-4 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-bold space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-amber-950">
                Saldo Kantin Digital Siswa
              </span>
              <div className="text-2xl font-black">
                Rp {(canteenAccount?.balance ?? 0).toLocaleString('id-ID')}
              </div>
              <span className="text-[10px] text-amber-900 block">
                Terkoneksi Gelang RFID / Kartu Pelajar Pintar
              </span>
            </div>

            {/* Set Daily Limit */}
            <div className="space-y-2 pt-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Atur Batas Belanja Harian (Maksimal per Hari)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="5000"
                  value={spendingLimitInput}
                  onChange={(e) => setSpendingLimitInput(Number(e.target.value))}
                  className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                />
                <button
                  type="button"
                  onClick={() => updateDailySpendingLimit(spendingLimitInput)}
                  className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer"
                >
                  Simpan Batas
                </button>
              </div>
            </div>

            {/* Top Up Fast */}
            <div className="pt-2 space-y-2 border-t border-slate-200 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Top Up Cepat Saldo Kantin
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[20000, 50000, 100000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => topUpCanteenBalance(amt)}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-amber-50 dark:hover:bg-amber-950 cursor-pointer"
                  >
                    + Rp {amt.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* History of Food / Canteen Purchases (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Riwayat Transaksi Jajan & Gizi Anak
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Membantu orang tua mengontrol nutrisi dan pola konsumsi harian anak di kantin sehat sekolah
            </p>

            <div className="space-y-2.5">
              {(canteenAccount?.transactions || []).map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{tx.item}</div>
                    <div className="text-[10px] text-slate-700 dark:text-slate-300">
                      Waktu: {tx.time} • Kategori: Makanan Sehat Terverifikasi
                    </div>
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">
                    - Rp {tx.amount.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: KALENDER AGENDA KEGIATAN */}
      {activeTab === 'agenda' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-500" />
            <span>Kalender Akademik & Agenda Kegiatan Penting</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {[
              {
                date: '28 September 2026',
                event: 'Penilaian Tengah Semester (PTS) Ganjil',
                type: 'Akademik',
                time: '07:30 – 12:30 WIB',
              },
              {
                date: '10 Oktober 2026',
                event: 'Pertemuan Parenting & Sosialisasi SNBT 2027',
                type: 'Parenting',
                time: '09:00 – 11:30 WIB',
              },
              {
                date: '18 November 2026',
                event: 'Nusantara Science & Art Expo 2026',
                type: 'Ekskul & Kreasi',
                time: '08:00 – 15:00 WIB',
              },
              {
                date: '18 Desember 2026',
                event: 'Pembagian Rapor Semester Ganjil',
                type: 'Rapor',
                time: '08:00 – 12:00 WIB',
              },
            ].map((ev, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-start gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 font-bold flex flex-col items-center justify-center shrink-0">
                  <span className="text-xs uppercase">{ev.date.split(' ')[1].slice(0, 3)}</span>
                  <span className="text-sm font-black">{ev.date.split(' ')[0]}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700">
                    {ev.type}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                    {ev.event}
                  </h4>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300">{ev.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
