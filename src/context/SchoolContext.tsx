import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  UserProfile,
  Student,
  Teacher,
  AttendanceRecord,
  AttendanceStatus,
  GradeItem,
  TeachingJournal,
  AnecdoteCase,
  BudgetProposal,
  EmergencyBroadcast,
  TuitionInvoice,
  CanteenTransaction,
  TeacherEvaluationPKG,
  ParentMessage,
  CanteenAccountData,
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_ATTENDANCE,
  INITIAL_GRADES,
  INITIAL_JOURNALS,
  INITIAL_ANECDOTE_CASES,
  INITIAL_BUDGET_PROPOSALS,
  INITIAL_EMERGENCY_BROADCAST,
  INITIAL_TUITION_INVOICES,
  INITIAL_CANTEEN_TXS,
  INITIAL_EVALUATIONS,
} from '../data/mockData';

export type AppView = 'landing' | 'portal_select' | 'login' | 'dashboard' | 'schema_docs';

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: string;
}

interface SchoolContextType {
  // Navigation & Role
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  activeRole: UserRole | null;
  setActiveRole: (role: UserRole | null) => void;
  currentUser: UserProfile | null;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Active Child for Orang Tua
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
  selectedChild: Student | undefined;

  // Core Data
  students: Student[];
  teachers: Teacher[];
  attendanceRecords: AttendanceRecord[];
  grades: GradeItem[];
  teachingJournals: TeachingJournal[];
  anecdoteCases: AnecdoteCase[];
  budgetProposals: BudgetProposal[];
  emergencyBroadcast: EmergencyBroadcast | null;
  tuitionInvoices: TuitionInvoice[];
  canteenTransactions: CanteenTransaction[];
  evaluations: TeacherEvaluationPKG[];

  // Smart Canteen limits & wallet
  canteenWalletBalances: Record<string, number>; // studentId -> balance
  canteenDailyLimits: Record<string, number>; // studentId -> daily limit
  topUpCanteenWallet: (studentId: string, amount: number) => void;
  setDailyCanteenLimit: (studentId: string, limit: number) => void;

  // Bridging Actions (Triangulasi 3 Arah)
  recordAttendance: (studentId: string, status: AttendanceStatus, note?: string) => void;
  submitLeavePermit: (studentId: string, reason: string, fileLabel?: string) => void;
  inputGrade: (
    studentId: string,
    subject: string,
    category: GradeItem['category'],
    score: number,
    competencyDescription: string
  ) => void;
  addTeachingJournal: (journal: Omit<TeachingJournal, 'id' | 'verifiedByKepsek'>) => void;
  reportAnecdoteCase: (
    studentId: string,
    type: AnecdoteCase['type'],
    severity: AnecdoteCase['severity'],
    description: string,
    actionTaken: string
  ) => void;
  updateAnecdoteStatus: (caseId: string, status: AnecdoteCase['status'], parentResponse?: string) => void;
  broadcastEmergency: (title: string, content: string, priority: EmergencyBroadcast['priority']) => void;
  markEmergencyAsRead: (userId: string) => void;
  approveBudgetProposal: (id: string, notes?: string) => void;
  rejectBudgetProposal: (id: string, reason?: string) => void;
  submitBudgetProposal: (proposal: Omit<BudgetProposal, 'id' | 'status' | 'submissionDate'>) => void;
  payTuition: (invoiceId: string, method: string) => void;
  submitTeacherEvaluationPKG: (evaluation: Omit<TeacherEvaluationPKG, 'id'>) => void;

  // Orang Tua helpers & aliases
  parentMessages: ParentMessage[];
  sendParentMessage: (message: string) => void;
  canteenAccount: CanteenAccountData;
  topUpCanteenBalance: (amount: number) => void;
  updateDailySpendingLimit: (limit: number) => void;
  tuitionBills: (TuitionInvoice & { month: string })[];
  payTuitionOnline: (billId: string, method: string) => void;
  respondToAnecdoteCase: (caseId: string, response: string) => void;

  // Feedback Notifications
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (title: string, description: string, type?: ToastMessage['type']) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [selectedChildId, setSelectedChildId] = useState<string>('std-1');

  // Load from local state
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [grades, setGrades] = useState<GradeItem[]>(INITIAL_GRADES);
  const [teachingJournals, setTeachingJournals] = useState<TeachingJournal[]>(INITIAL_JOURNALS);
  const [anecdoteCases, setAnecdoteCases] = useState<AnecdoteCase[]>(INITIAL_ANECDOTE_CASES);
  const [budgetProposals, setBudgetProposals] = useState<BudgetProposal[]>(INITIAL_BUDGET_PROPOSALS);
  const [emergencyBroadcast, setEmergencyBroadcast] = useState<EmergencyBroadcast | null>(INITIAL_EMERGENCY_BROADCAST);
  const [tuitionInvoices, setTuitionInvoices] = useState<TuitionInvoice[]>(INITIAL_TUITION_INVOICES);
  const [canteenTransactions, setCanteenTransactions] = useState<CanteenTransaction[]>(INITIAL_CANTEEN_TXS);
  const [evaluations, setEvaluations] = useState<TeacherEvaluationPKG[]>(INITIAL_EVALUATIONS);

  // Canteen state
  const [canteenWalletBalances, setCanteenWalletBalances] = useState<Record<string, number>>({
    'std-1': 145000,
    'std-2': 180000,
  });
  const [canteenDailyLimits, setCanteenDailyLimits] = useState<Record<string, number>>({
    'std-1': 35000,
    'std-2': 30000,
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const showToast = (title: string, description: string, type: ToastMessage['type'] = 'success') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      description,
      type,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setToasts((prev) => [newToast, ...prev].slice(0, 4));
    setTimeout(() => {
      dismissToast(newToast.id);
    }, 6000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const currentUser: UserProfile | null = activeRole
    ? activeRole === 'KEPALA_SEKOLAH'
      ? {
          id: 'user-kepsek',
          name: 'Drs. H. Mulyadi, M.M.',
          email: 'kepsek@smanusantaraunggul.sch.id',
          role: 'KEPALA_SEKOLAH',
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
          nipOrNisn: '197005101995121001',
          phone: '081198765432',
        }
      : activeRole === 'GURU'
      ? {
          id: 'tch-1',
          name: 'Budi Santoso, M.Pd.',
          email: 'budi.santoso@smanusantaraunggul.sch.id',
          role: 'GURU',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          nipOrNisn: '198405122008011003',
          phone: '081234567891',
        }
      : {
          id: 'user-parent',
          name: 'Hendra Pratama, S.T. (Wali Murid)',
          email: 'hendra.pratama@gmail.com',
          role: 'ORANG_TUA',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
          phone: '081234567890',
        }
    : null;

  const loginAs = (role: UserRole) => {
    setActiveRole(role);
    setCurrentView('dashboard');
    showToast(
      'Login Berhasil',
      `Selamat datang di portal ${
        role === 'KEPALA_SEKOLAH' ? 'Kepala Sekolah' : role === 'GURU' ? 'Guru' : 'Orang Tua / Wali'
      }`,
      'info'
    );
  };

  const logout = () => {
    setActiveRole(null);
    setCurrentView('landing');
    showToast('Logout Berhasil', 'Anda telah keluar dari sesi portal sekolah.', 'info');
  };

  const selectedChild = students.find((s) => s.id === selectedChildId);

  // 1. Bridging Action: Record Attendance (Guru inputs -> Orang Tua gets alert -> Kepsek macro stats update)
  const recordAttendance = (studentId: string, status: AttendanceStatus, note?: string) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const today = new Date().toISOString().split('T')[0];
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      studentId,
      studentName: student.name,
      className: student.className,
      date: today,
      status,
      checkInTime: status === 'HADIR' ? new Date().toLocaleTimeString('id-ID') + ' WIB' : undefined,
      gateMethod: 'Presensi Guru',
      note: note || `Presensi kilat oleh Guru Pengampu`,
    };

    setAttendanceRecords((prev) => [newRecord, ...prev.filter((r) => !(r.studentId === studentId && r.date === today))]);

    // Update student attendance rate calculation
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newRate = status === 'HADIR' ? Math.min(100, s.attendanceRate + 0.5) : Math.max(40, s.attendanceRate - 2.5);
          return {
            ...s,
            attendanceRate: parseFloat(newRate.toFixed(1)),
            status: newRate < 75 ? 'Rawan' : 'Aktif',
            dropoutRiskScore: newRate < 75 ? Math.min(95, s.dropoutRiskScore + 15) : Math.max(5, s.dropoutRiskScore - 2),
          };
        }
        return s;
      })
    );

    // Triangulation Toast
    showToast(
      '⚡ Triangulasi Presensi Terkirim!',
      `Presensi [${status}] untuk ${student.name} tersimpan. Notifikasi otomatis diteruskan ke Orang Tua & agregasi Kepsek diperbarui.`,
      status === 'HADIR' ? 'success' : 'warning'
    );
  };

  // Submit formal leave permit (Orang Tua -> Guru & Kepsek)
  const submitLeavePermit = (studentId: string, reason: string, fileLabel?: string) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;
    const today = new Date().toISOString().split('T')[0];
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      studentId,
      studentName: student.name,
      className: student.className,
      date: today,
      status: 'IZIN',
      gateMethod: 'Presensi Guru',
      note: `Pengajuan Izin Resmi Orang Tua: ${reason}`,
      doctorLetterUrl: fileLabel || 'Surat_Keterangan_Resmi.pdf',
    };
    setAttendanceRecords((prev) => [newRecord, ...prev]);
    showToast(
      'Permohonan Izin Diajukan',
      `Surat izin untuk ${student.name} berhasil diunggah dan diverifikasi ke wali kelas.`,
      'success'
    );
  };

  // 2. Bridging Action: Input Grade (Guru inputs -> Orang Tua notified -> Kepsek academic heatmap updates)
  const inputGrade = (
    studentId: string,
    subject: string,
    category: GradeItem['category'],
    score: number,
    competencyDescription: string
  ) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const newGrade: GradeItem = {
      id: `grd-${Date.now()}`,
      studentId,
      studentName: student.name,
      className: student.className,
      subject,
      category,
      score,
      maxScore: 100,
      date: new Date().toISOString().split('T')[0],
      competencyDescription,
    };

    setGrades((prev) => [newGrade, ...prev]);

    // Recalculate average grade for student
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newAvg = parseFloat(((s.averageGrade * 4 + score) / 5).toFixed(1));
          return {
            ...s,
            averageGrade: newAvg,
            status: newAvg < 65 || s.attendanceRate < 75 ? 'Rawan' : 'Aktif',
            dropoutRiskScore: newAvg < 65 ? Math.min(90, s.dropoutRiskScore + 10) : Math.max(5, s.dropoutRiskScore - 5),
          };
        }
        return s;
      })
    );

    showToast(
      '📊 Penilaian Transparan Tersinkron',
      `Nilai ${subject} (${score}) untuk ${student.name} berhasil disimpan. Rapor orang tua otomatis ter-update & analitik Kepsek disegarkan.`,
      'success'
    );
  };

  // Add Teaching Journal
  const addTeachingJournal = (journalData: Omit<TeachingJournal, 'id' | 'verifiedByKepsek'>) => {
    const newJournal: TeachingJournal = {
      ...journalData,
      id: `jrn-${Date.now()}`,
      verifiedByKepsek: true,
    };
    setTeachingJournals((prev) => [newJournal, ...prev]);
    showToast('Jurnal Tersimpan', 'Jurnal mengajar digital berhasil diinput ke silabus resmi.', 'success');
  };

  // 3. Bridging Action: Anecdote Case (BK Counseling Triangle)
  const reportAnecdoteCase = (
    studentId: string,
    type: AnecdoteCase['type'],
    severity: AnecdoteCase['severity'],
    description: string,
    actionTaken: string
  ) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const newCase: AnecdoteCase = {
      id: `cse-${Date.now()}`,
      studentId,
      studentName: student.name,
      className: student.className,
      reporterTeacherId: currentUser?.id || 'tch-1',
      reporterTeacherName: currentUser?.name || 'Budi Santoso, M.Pd.',
      date: new Date().toISOString().split('T')[0],
      type,
      severity,
      description,
      actionTaken,
      status: severity.includes('Tinggi') ? 'Panggilan Orang Tua' : 'Diteruskan ke BK',
      parentNotified: true,
    };

    setAnecdoteCases((prev) => [newCase, ...prev]);

    showToast(
      '🛡️ Segitiga Kasus Konseling Terdistribusi',
      `Laporan "${type}" siswa ${student.name} diteruskan ke Guru BK & Kepala Sekolah. Notifikasi resmi dikirimkan ke Orang Tua.`,
      type.includes('Positif') ? 'success' : 'warning'
    );
  };

  const updateAnecdoteStatus = (caseId: string, status: AnecdoteCase['status'], parentResponse?: string) => {
    setAnecdoteCases((prev) =>
      prev.map((c) => (c.id === caseId ? { ...c, status, ...(parentResponse ? { parentResponse } : {}) } : c))
    );
    showToast('Status Kasus Diperbarui', `Status penanganan diubah menjadi "${status}".`, 'info');
  };

  // 4. Emergency Broadcast (Kepsek -> Guru & Ortu)
  const broadcastEmergency = (title: string, content: string, priority: EmergencyBroadcast['priority']) => {
    const newBroadcast: EmergencyBroadcast = {
      id: `emg-${Date.now()}`,
      title,
      content,
      sender: currentUser?.name || 'Kepala Sekolah',
      timestamp: new Date().toLocaleString('id-ID'),
      priority,
      targetAudience: ['GURU', 'ORANG_TUA'],
      readByUsers: [currentUser?.id || 'user-kepsek'],
    };
    setEmergencyBroadcast(newBroadcast);
    showToast(
      '📢 Broadcast Darurat Terkirim!',
      'Pengumuman prioritas tinggi langsung dimunculkan di dashboard Guru dan Orang Tua.',
      'error'
    );
  };

  const markEmergencyAsRead = (userId: string) => {
    if (!emergencyBroadcast) return;
    setEmergencyBroadcast((prev) =>
      prev
        ? {
            ...prev,
            readByUsers: Array.from(new Set([...prev.readByUsers, userId])),
          }
        : null
    );
    showToast('Telah Dikonfirmasi', 'Status baca pengumuman darurat telah tersimpan.', 'info');
  };

  // Budget Approvals
  const approveBudgetProposal = (id: string, notes?: string) => {
    setBudgetProposals((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'APPROVED', approvalNotes: notes || 'Disetujui oleh Kepala Sekolah' } : b))
    );
    showToast('Proposal Disetujui', 'Anggaran operasional kegiatan telah disahkan.', 'success');
  };

  const rejectBudgetProposal = (id: string, reason?: string) => {
    setBudgetProposals((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'REJECTED', rejectionReason: reason || 'Perlu revisi anggaran' } : b))
    );
    showToast('Proposal Ditolak', 'Pengajuan dikembalikan dengan catatan revisi.', 'warning');
  };

  const submitBudgetProposal = (proposalData: Omit<BudgetProposal, 'id' | 'status' | 'submissionDate'>) => {
    const newProp: BudgetProposal = {
      ...proposalData,
      id: `bg-${Date.now()}`,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'PENDING',
    };
    setBudgetProposals((prev) => [newProp, ...prev]);
    showToast('Proposal Diajukan', 'Pengajuan dana diteruskan ke Kepala Sekolah untuk persetujuan.', 'info');
  };

  // Tuition Payment
  const payTuition = (invoiceId: string, method: string) => {
    setTuitionInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'LUNAS',
              paymentDate: new Date().toLocaleString('id-ID') + ' WIB',
              paymentMethod: method,
              receiptNumber: `REC/SPP/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`,
            }
          : inv
      )
    );
    showToast('Pembayaran Berhasil', `SPP berhasil dibayar melalui ${method}. Kuitansi otomatis diterbitkan!`, 'success');
  };

  // Smart Canteen
  const topUpCanteenWallet = (studentId: string, amount: number) => {
    setCanteenWalletBalances((prev) => ({
      ...prev,
      [studentId]: (prev[studentId] || 0) + amount,
    }));
    showToast('Top-up Kantin Sukses', `Saldo smart canteen bertambah Rp ${amount.toLocaleString('id-ID')}.`, 'success');
  };

  const setDailyCanteenLimit = (studentId: string, limit: number) => {
    setCanteenDailyLimits((prev) => ({
      ...prev,
      [studentId]: limit,
    }));
    showToast('Batas Jajan Diperbarui', `Batas jajan harian diset ke Rp ${limit.toLocaleString('id-ID')}.`, 'info');
  };

  // Teacher PKG evaluation
  const submitTeacherEvaluationPKG = (evalData: Omit<TeacherEvaluationPKG, 'id'>) => {
    const newEval: TeacherEvaluationPKG = {
      ...evalData,
      id: `pkg-${Date.now()}`,
    };
    setEvaluations((prev) => [newEval, ...prev]);

    // update teacher PKG score
    setTeachers((prev) =>
      prev.map((t) => (t.id === evalData.teacherId ? { ...t, pkgScore: Math.round(evalData.finalScore) } : t))
    );
    showToast('E-Kinerja Disimpan', 'Penilaian Kinerja Guru berhasil direkam dan diarsipkan.', 'success');
  };

  // 2-Way Parent Messages (Buku Penghubung Digital)
  const [parentMessages, setParentMessages] = useState<ParentMessage[]>([
    {
      id: 'msg-1',
      senderRole: 'ORANG_TUA',
      senderName: 'Hendra Pratama, S.T. (Orang Tua Rizky)',
      message: 'Selamat pagi Pak Budi, izin konfirmasi terkait persiapan bimbingan OSN Matematika untuk Rizky apakah diadakan hari Sabtu ini?',
      timestamp: '07:30 WIB',
      isReadByTeacher: true,
    },
    {
      id: 'msg-2',
      senderRole: 'GURU',
      senderName: 'Budi Santoso, M.Pd. (Wali Kelas XI MIPA 1)',
      message: 'Pagi Pak Hendra. Benar, simulasi dan pendampingan intensif OSN diadakan Sabtu pukul 08:30 di Lab Komputer. Mohon Rizky membawa laptop jika memungkinkan.',
      timestamp: '07:45 WIB',
      isReadByTeacher: true,
    },
  ]);

  const sendParentMessage = (message: string) => {
    const newMsg: ParentMessage = {
      id: `msg-${Date.now()}`,
      senderRole: 'ORANG_TUA',
      senderName: currentUser?.name || 'Hendra Pratama, S.T. (Orang Tua)',
      message,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
      isReadByTeacher: false,
    };
    setParentMessages((prev) => [...prev, newMsg]);
    showToast('Pesan Terkirim', 'Pesan telah diteruskan ke Wali Kelas XI MIPA 1.', 'success');
  };

  const respondToAnecdoteCase = (caseId: string, response: string) => {
    updateAnecdoteStatus(caseId, 'Selesai', response);
    showToast('Tanggapan Terkirim', 'Tanggapan Anda telah diterima dan diarsipkan oleh Tim Konseling Sekolah.', 'success');
  };

  const activeChildId = selectedChildId || students[0]?.id || 'std-1';

  const canteenAccount: CanteenAccountData = {
    balance: canteenWalletBalances[activeChildId] ?? 145000,
    dailyLimit: canteenDailyLimits[activeChildId] ?? 35000,
    transactions: canteenTransactions
      .filter((tx) => tx.studentId === activeChildId)
      .map((tx) => ({
        id: tx.id,
        item: tx.itemName,
        amount: tx.amount,
        time: tx.timestamp,
        category: tx.category,
      })),
  };

  const topUpCanteenBalance = (amount: number) => {
    topUpCanteenWallet(activeChildId, amount);
  };

  const updateDailySpendingLimit = (limit: number) => {
    setDailyCanteenLimit(activeChildId, limit);
  };

  const tuitionBills = tuitionInvoices
    .filter((inv) => inv.studentId === activeChildId)
    .map((inv) => ({
      ...inv,
      month: `${inv.month} ${inv.year}`,
    }));

  const payTuitionOnline = (billId: string, method: string) => {
    payTuition(billId, method);
  };

  return (
    <SchoolContext.Provider
      value={{
        currentView,
        setCurrentView,
        activeRole,
        setActiveRole,
        currentUser,
        loginAs,
        logout,
        isDarkMode,
        toggleDarkMode,
        selectedChildId,
        setSelectedChildId,
        selectedChild,
        students,
        teachers,
        attendanceRecords,
        grades,
        teachingJournals,
        anecdoteCases,
        budgetProposals,
        emergencyBroadcast,
        tuitionInvoices,
        canteenTransactions,
        evaluations,
        canteenWalletBalances,
        canteenDailyLimits,
        topUpCanteenWallet,
        setDailyCanteenLimit,
        recordAttendance,
        submitLeavePermit,
        inputGrade,
        addTeachingJournal,
        reportAnecdoteCase,
        updateAnecdoteStatus,
        broadcastEmergency,
        markEmergencyAsRead,
        approveBudgetProposal,
        rejectBudgetProposal,
        submitBudgetProposal,
        payTuition,
        submitTeacherEvaluationPKG,
        parentMessages,
        sendParentMessage,
        canteenAccount,
        topUpCanteenBalance,
        updateDailySpendingLimit,
        tuitionBills,
        payTuitionOnline,
        respondToAnecdoteCase,
        toasts,
        dismissToast,
        showToast,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
