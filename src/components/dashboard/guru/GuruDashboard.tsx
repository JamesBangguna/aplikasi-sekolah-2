import React, { useState } from 'react';
import { useSchool } from '../../../context/SchoolContext';
import {
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  FileSpreadsheet,
  QrCode,
  Sparkles,
  Send,
  Plus,
  AlertCircle,
  HelpCircle,
  Award,
  Layers,
  FileText,
  Upload,
  UserCheck,
  Check,
  X,
} from 'lucide-react';
import { AttendanceStatus } from '../../../types';

export const GuruDashboard: React.FC = () => {
  const {
    students,
    attendanceRecords,
    recordAttendance,
    teachingJournals,
    addTeachingJournal,
    grades,
    inputGrade,
    anecdoteCases,
    reportAnecdoteCase,
    showToast,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<
    'presensi' | 'jurnal' | 'buku_nilai' | 'lms' | 'anekdot_bk'
  >('presensi');

  const [selectedClass, setSelectedClass] = useState('XI MIPA 1');

  // Filter students by selected class
  const classStudents = students.filter((s) => s.className === selectedClass);

  // Teaching Journal form state
  const [journalTopic, setJournalTopic] = useState('');
  const [journalStandard, setJournalStandard] = useState('KD 3.5 & 4.5 Kurikulum Merdeka');
  const [journalMethod, setJournalMethod] = useState('Problem-Based Learning & Diskusi Kolaboratif');
  const [journalNotes, setJournalNotes] = useState('');

  // Grade Input Form state
  const [selectedStudentForGrade, setSelectedStudentForGrade] = useState(classStudents[0]?.id || 'std-1');
  const [gradeCategory, setGradeCategory] = useState<'Tugas' | 'Kuis' | 'PTS' | 'PAS'>('Tugas');
  const [gradeScore, setGradeScore] = useState<number>(88);
  const [gradeCompetency, setGradeCompetency] = useState('');

  // Anecdote Case Form state
  const [selectedStudentForCase, setSelectedStudentForCase] = useState(classStudents[0]?.id || 'std-1');
  const [caseType, setCaseType] = useState<
    'Positif (Prestasi)' | 'Pelanggaran Disiplin' | 'Konseling Akademik' | 'Sosial/Emosional'
  >('Pelanggaran Disiplin');
  const [caseSeverity, setCaseSeverity] = useState<
    'Rendah' | 'Sedang' | 'Tinggi (Perlu Panggilan Orang Tua)'
  >('Sedang');
  const [caseDescription, setCaseDescription] = useState('');
  const [caseAction, setCaseAction] = useState('');

  // Mini LMS state
  const [quizScorePreview, setQuizScorePreview] = useState<number | null>(null);

  // Auto Competency Description Generator (Template / Smart AI Logic)
  const generateAutoCompetencyDescription = (score: number) => {
    if (score >= 90) {
      return 'Siswa menunjukkan penguasaan sangat tinggi dalam menganalisis konsep kalkulus diferensial dan pemecahan model kontekstual secara mandiri dan kreatif.';
    } else if (score >= 80) {
      return 'Siswa telah menguasai kompetensi dasar dengan baik dan mampu menyelesaikan tugas terstruktur, perlu pendalaman pada verifikasi hasil akhir.';
    } else if (score >= 70) {
      return 'Siswa cukup memahami materi, namun masih memerlukan pendampingan berkala dalam tahapan penurunan rumus matematika kompleks.';
    } else {
      return 'Siswa perlu bimbingan intensif dan remedial terjadwal pada pemahaman dasar materi serta latihan soal mandiri di rumah.';
    }
  };

  const handleGenerateDescClick = () => {
    const desc = generateAutoCompetencyDescription(gradeScore);
    setGradeCompetency(desc);
    showToast('Deskripsi Dihasilkan', 'Deskripsi capaian rapor Kurikulum Merdeka otomatis digenerate.', 'info');
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find((s) => s.id === selectedStudentForGrade);
    if (!student) return;

    const desc = gradeCompetency || generateAutoCompetencyDescription(gradeScore);
    inputGrade(student.id, 'Matematika Peminatan', gradeCategory, gradeScore, desc);
    setGradeScore(85);
    setGradeCompetency('');
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalTopic) {
      showToast('Isi Pokok Bahasan', 'Tuliskan materi pelajaran hari ini.', 'warning');
      return;
    }
    addTeachingJournal({
      date: new Date().toISOString().split('T')[0],
      teacherId: 'tch-1',
      teacherName: 'Budi Santoso, M.Pd.',
      className: selectedClass,
      subject: 'Matematika Peminatan',
      topic: journalTopic,
      competencyStandard: journalStandard,
      learningMethod: journalMethod,
      notes: journalNotes || 'Kegiatan belajar mengajar berjalan kondusif.',
    });
    setJournalTopic('');
    setJournalNotes('');
  };

  const handleSaveAnecdote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseDescription) {
      showToast('Isi Kronologi', 'Tuliskan catatan kejadian siswa.', 'warning');
      return;
    }
    reportAnecdoteCase(selectedStudentForCase, caseType, caseSeverity, caseDescription, caseAction);
    setCaseDescription('');
    setCaseAction('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Teacher schedule today & Class Selector */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider block">
            JADWAL MENGAJAR HARI INI • KAMIS
          </span>
          <h2 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
            XI MIPA 1 — Matematika Peminatan (Jam ke 3-4, 08:30 – 10:00 WIB)
          </h2>
          <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
            Materi: Turunan Fungsi Trigonometri • Ruang Lab Komputasi A3
          </p>
        </div>

        {/* Class Filter Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Pilih Kelas:</label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white outline-none cursor-pointer"
          >
            <option value="XI MIPA 1">XI MIPA 1 (32 Siswa)</option>
            <option value="XI MIPA 2">XI MIPA 2 (30 Siswa)</option>
            <option value="XII MIPA 1">XII MIPA 1 (28 Siswa)</option>
          </select>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'presensi', label: 'Presensi Cepat & QR', icon: <QrCode className="w-4 h-4" /> },
          { id: 'jurnal', label: 'Jurnal Mengajar Digital', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'buku_nilai', label: 'Buku Nilai & E-Rapor', icon: <FileSpreadsheet className="w-4 h-4" /> },
          { id: 'lms', label: 'Mini LMS & Bank Soal', icon: <Layers className="w-4 h-4" /> },
          { id: 'anekdot_bk', label: 'Catatan Anekdot BK', icon: <Award className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PRESENSI CEPAT & QR SCANNER */}
      {activeTab === 'presensi' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-amber-500" />
                  <span>Presensi Kilat — Kelas {selectedClass}</span>
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Ketik atau ketuk tombol status. Data otomatis terhubung ke orang tua & rekap Kepala Sekolah secara real-time.
                </p>
              </div>

              {/* Fast Action: All Present */}
              <button
                onClick={() => {
                  classStudents.forEach((st) => recordAttendance(st.id, 'HADIR'));
                  showToast('Semua Hadir', `Presensi HADIR massal untuk kelas ${selectedClass} disimpan.`, 'success');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Tandai Semua Hadir</span>
              </button>
            </div>

            {/* Students Attendance List with One-Tap Buttons */}
            <div className="space-y-2.5 pt-2">
              {classStudents.map((student) => {
                const todayRec = attendanceRecords.find(
                  (r) => r.studentId === student.id && r.date === new Date().toISOString().split('T')[0]
                );
                const currentStatus: AttendanceStatus = todayRec?.status || 'HADIR';

                return (
                  <div
                    key={student.id}
                    className="p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-300 dark:border-slate-700"
                      />
                      <div>
                        <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-2">
                          {student.name}
                          {student.status === 'Rawan' && (
                            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-red-100 dark:bg-red-950 text-red-600">
                              Rawan
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-700 dark:text-slate-300">
                          NISN: {student.nisn} • Rerata Kehadiran: {student.attendanceRate}%
                        </div>
                      </div>
                    </div>

                    {/* Fast Status Selector Pills */}
                    <div className="flex items-center gap-1.5 self-end sm:self-center">
                      {(['HADIR', 'SAKIT', 'IZIN', 'ALPA'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => recordAttendance(student.id, st)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            currentStatus === st
                              ? st === 'HADIR'
                                ? 'bg-emerald-600 text-white shadow-sm'
                                : st === 'SAKIT'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : st === 'IZIN'
                                ? 'bg-amber-600 text-white shadow-sm'
                                : 'bg-red-600 text-white shadow-sm'
                              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: JURNAL MENGAJAR DIGITAL */}
      {activeTab === 'jurnal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-500" />
              <span>Input Jurnal Mengajar Digital</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Otomatis terarsip ke silabus kurikulum dan diverifikasi Kepala Sekolah
            </p>

            <form onSubmit={handleSaveJournal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pokok Bahasan / Materi Hari Ini *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Turunan Fungsi Trigonometri Lanjutan"
                  value={journalTopic}
                  onChange={(e) => setJournalTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Standar Capaian Pembelajaran (CP / KD)
                </label>
                <input
                  type="text"
                  value={journalStandard}
                  onChange={(e) => setJournalStandard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Model & Metode Pembelajaran
                </label>
                <input
                  type="text"
                  value={journalMethod}
                  onChange={(e) => setJournalMethod(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Catatan Keterlaksanaan Kelas & Kendala
                </label>
                <textarea
                  rows={3}
                  placeholder="Siswa aktif berdiskusi, materi tersampaikan tuntas..."
                  value={journalNotes}
                  onChange={(e) => setJournalNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-amber-600 hover:bg-amber-700 shadow cursor-pointer transition-colors"
              >
                Simpan & Terbitkan Jurnal
              </button>
            </form>
          </div>

          {/* Riwayat Jurnal Sebelumnya */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Riwayat Jurnal Mengajar Terverifikasi
            </h3>

            <div className="space-y-3">
              {teachingJournals.map((j) => (
                <div
                  key={j.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded">
                      {j.className} • {j.date}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Terverifikasi Kepala Sekolah
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{j.topic}</h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>Metode:</strong> {j.learningMethod}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                    "{j.notes}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BUKU NILAI & E-RAPOR */}
      {activeTab === 'buku_nilai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-amber-500" />
              <span>Input Nilai & Deskripsi Rapor</span>
            </h3>

            <form onSubmit={handleSaveGrade} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pilih Siswa
                </label>
                <select
                  value={selectedStudentForGrade}
                  onChange={(e) => setSelectedStudentForGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                >
                  {classStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.className})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Kategori Penilaian
                  </label>
                  <select
                    value={gradeCategory}
                    onChange={(e) => setGradeCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Tugas">Tugas Harian (20%)</option>
                    <option value="Kuis">Kuis Formatif (20%)</option>
                    <option value="PTS">PTS Tengah Semester (30%)</option>
                    <option value="PAS">PAS Akhir Semester (30%)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Angka (0-100)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={gradeScore}
                    onChange={(e) => setGradeScore(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none font-bold"
                  />
                </div>
              </div>

              {/* Generator Deskripsi Otomatis */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Deskripsi Capaian Kompetensi (Rapor)
                  </label>
                  <button
                    type="button"
                    onClick={handleGenerateDescClick}
                    className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Otomatis</span>
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Klik 'Generate Otomatis' atau tuliskan deskripsi capaian kompetensi..."
                  value={gradeCompetency}
                  onChange={(e) => setGradeCompetency(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow cursor-pointer transition-colors"
              >
                Simpan & Notifikasi ke Orang Tua
              </button>
            </form>
          </div>

          {/* Rekap Nilai Kelas */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Buku Nilai Matematika — Kelas {selectedClass}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 px-3">Siswa</th>
                    <th className="py-2.5 px-3">Kategori</th>
                    <th className="py-2.5 px-3">Nilai</th>
                    <th className="py-2.5 px-3">Tanggal</th>
                    <th className="py-2.5 px-3">Deskripsi Capaian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {grades.map((g) => (
                    <tr key={g.id}>
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                        {g.studentName}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                          {g.category}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`font-black ${
                            g.score >= 85
                              ? 'text-emerald-600'
                              : g.score >= 70
                              ? 'text-blue-600'
                              : 'text-red-500'
                          }`}
                        >
                          {g.score}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{g.date}</td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300 max-w-xs line-clamp-2">
                        {g.competencyDescription}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MINI LMS & BANK SOAL */}
      {activeTab === 'lms' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-500" />
              <span>Unggah Materi Belajar (PDF/Video)</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Kirimkan modul atau rekaman praktikum agar dapat diakses murid dari rumah.
            </p>
            <div className="p-6 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center hover:border-amber-400 cursor-pointer transition-colors">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Tarik file atau klik untuk unggah modul
              </span>
              <span className="text-[10px] text-slate-600 dark:text-slate-300">Maks. 50 MB (PDF, MP4, PPTX)</span>
            </div>
            <button
              onClick={() => showToast('Materi Terunggah', 'Modul "Kalkulus Lanjutan v2.pdf" berhasil dipublikasi.', 'success')}
              className="w-full py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 cursor-pointer"
            >
              Publikasikan Modul
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-500" />
              <span>Bank Soal Pilihan Ganda Online</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Ujian otomatis terkoreksi sistem dengan rekapitulasi analisis butir soal.
            </p>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between">
                <span>Kuis Turunan #1 (15 Soal)</span>
                <span className="font-bold text-emerald-600">32/32 Siswa Mengerjakan</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between">
                <span>Tryout SNBT Matematika (20 Soal)</span>
                <span className="font-bold text-amber-600">Sedang Berlangsung</span>
              </div>
            </div>
            <button
              onClick={() => showToast('Kuis Dibuat', 'Kuis Pilihan Ganda baru siap diakses murid.', 'success')}
              className="w-full py-2 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
            >
              + Buat Soal Pilihan Ganda
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Koreksi Otomatis & Rekap Skor</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Hasil koreksi instan langsung tersinkron ke buku nilai tanpa perlu koreksi manual.
            </p>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
              <div className="text-3xl font-black text-emerald-600">89.4</div>
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                Rerata Skor Kelas Terakhir
              </span>
            </div>
            <button
              onClick={() => showToast('Nilai Diekspor', 'Nilai kuis otomatis masuk ke Buku Nilai semester.', 'info')}
              className="w-full py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 cursor-pointer"
            >
              Impor ke Buku Nilai
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: CATATAN ANEKDOT BK (SEGITIGA KONSULING) */}
      {activeTab === 'anekdot_bk' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Input Catatan Anekdot Siswa (BK)</span>
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Laporan perkembangan perilaku siswa otomatis tembus ke Tim BK, Kepala Sekolah, dan Orang Tua
              </p>
            </div>

            <form onSubmit={handleSaveAnecdote} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pilih Siswa
                </label>
                <select
                  value={selectedStudentForCase}
                  onChange={(e) => setSelectedStudentForCase(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                >
                  {classStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.className})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Jenis Kejadian
                  </label>
                  <select
                    value={caseType}
                    onChange={(e) => setCaseType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Pelanggaran Disiplin">Pelanggaran Disiplin</option>
                    <option value="Positif (Prestasi)">Positif (Prestasi / Karakter)</option>
                    <option value="Konseling Akademik">Konseling Akademik</option>
                    <option value="Sosial/Emosional">Sosial / Emosional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Tingkat Urgensi
                  </label>
                  <select
                    value={caseSeverity}
                    onChange={(e) => setCaseSeverity(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Rendah">Rendah (Internal)</option>
                    <option value="Sedang">Sedang (Perlu Pantauan)</option>
                    <option value="Tinggi (Perlu Panggilan Orang Tua)">Tinggi (Panggilan Ortu)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Deskripsi Kronologi Kejadian *
                </label>
                <textarea
                  rows={3}
                  placeholder="Ceritakan detail kejadian secara objektif..."
                  value={caseDescription}
                  onChange={(e) => setCaseDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tindakan Langsung Guru
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Diberi teguran lisan & dirujuk ke BK"
                  value={caseAction}
                  onChange={(e) => setCaseAction(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-red-600 hover:bg-red-700 shadow cursor-pointer transition-colors"
              >
                Kirim Laporan Kasus Konseling
              </button>
            </form>
          </div>

          {/* Riwayat Kasus Terbuka */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Log Kasus Konseling & Catatan Karakter Aktif
            </h3>

            <div className="space-y-3">
              {anecdoteCases.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {c.studentName} ({c.className})
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        c.type.includes('Positif')
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700'
                          : 'bg-red-100 dark:bg-red-950 text-red-700'
                      }`}
                    >
                      {c.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{c.description}</p>
                  <div className="text-[11px] text-slate-700 dark:text-slate-300 pt-1 border-t border-slate-200 dark:border-slate-800 flex justify-between">
                    <span>Pelapor: {c.reporterTeacherName}</span>
                    <span className="font-semibold text-blue-600">Status: {c.status}</span>
                  </div>
                  {c.parentResponse && (
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg">
                      <strong>Respon Orang Tua:</strong> "{c.parentResponse}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
