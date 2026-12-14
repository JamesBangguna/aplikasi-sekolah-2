export type UserRole = 'KEPALA_SEKOLAH' | 'GURU' | 'ORANG_TUA';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  nipOrNisn?: string;
  phone?: string;
}

export interface Student {
  id: string;
  nisn: string;
  name: string;
  className: string;
  gender: 'L' | 'P';
  parentName: string;
  parentPhone: string;
  avatar: string;
  attendanceRate: number; // percentage
  averageGrade: number;
  dropoutRiskScore: number; // 0 - 100 (high risk > 65)
  riskFactors?: string[];
  status: 'Aktif' | 'Rawan' | 'Cuti';
}

export interface Teacher {
  id: string;
  nip: string;
  name: string;
  subject: string;
  classes: string[];
  avatar: string;
  punctualityScore: number; // 0 - 100
  journalSubmissionRate: number; // 0 - 100
  feedbackRating: number; // 1 - 5
  pkgScore: number; // 0 - 100 (Penilaian Kinerja Guru)
}

export type AttendanceStatus = 'HADIR' | 'SAKIT' | 'IZIN' | 'ALPA';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  date: string;
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
  gateMethod?: 'RFID Card' | 'Face Recognition' | 'Presensi Guru';
  note?: string;
  doctorLetterUrl?: string;
}

export interface GradeItem {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  subject: string;
  category: 'Tugas' | 'Kuis' | 'PTS' | 'PAS' | 'Ekstrakurikuler';
  score: number;
  maxScore: number;
  date: string;
  competencyDescription: string;
}

export interface TeachingJournal {
  id: string;
  date: string;
  teacherId: string;
  teacherName: string;
  className: string;
  subject: string;
  topic: string;
  competencyStandard: string;
  learningMethod: string;
  notes: string;
  verifiedByKepsek: boolean;
}

export interface AnecdoteCase {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  reporterTeacherId: string;
  reporterTeacherName: string;
  date: string;
  type: 'Positif (Prestasi)' | 'Pelanggaran Disiplin' | 'Konseling Akademik' | 'Sosial/Emosional';
  severity: 'Rendah' | 'Sedang' | 'Tinggi (Perlu Panggilan Orang Tua)';
  description: string;
  actionTaken: string;
  status: 'Ditangani Guru' | 'Diteruskan ke BK' | 'Panggilan Orang Tua' | 'Selesai';
  parentNotified: boolean;
  parentResponse?: string;
}

export interface BudgetProposal {
  id: string;
  title: string;
  applicant: string;
  role: 'Guru' | 'OSIS' | 'Kesiswaan';
  amount: number;
  category: 'Sarana & Prasarana' | 'Lomba Siswa' | 'Ekstrakurikuler' | 'Pelatihan Guru';
  submissionDate: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
  approvalNotes?: string;
}

export interface EmergencyBroadcast {
  id: string;
  title: string;
  content: string;
  sender: string;
  timestamp: string;
  priority: 'KRITIS' | 'TINGGI' | 'INFO_PENTING';
  targetAudience: ('GURU' | 'ORANG_TUA')[];
  readByUsers: string[]; // user IDs who confirmed reading
}

export interface TuitionInvoice {
  id: string;
  studentId: string;
  month: string;
  year: number;
  amount: number;
  dueDate: string;
  status: 'LUNAS' | 'BELUM_BAYAR' | 'TERLAMBAT';
  paymentDate?: string;
  paymentMethod?: string;
  receiptNumber?: string;
}

export interface CanteenTransaction {
  id: string;
  studentId: string;
  itemName: string;
  category: 'Makanan Sehat' | 'Minuman' | 'Buah/Camilan';
  amount: number;
  timestamp: string;
  canteenStall: string;
}

export interface TeacherEvaluationPKG {
  id: string;
  teacherId: string;
  evaluator: string;
  period: string;
  pedagogikScore: number;
  kepribadianScore: number;
  sosialScore: number;
  profesionalScore: number;
  finalScore: number;
  recommendations: string;
}

export interface ParentMessage {
  id: string;
  senderRole: 'ORANG_TUA' | 'GURU';
  senderName: string;
  message: string;
  timestamp: string;
  isReadByTeacher: boolean;
}

export interface CanteenAccountData {
  balance: number;
  dailyLimit: number;
  transactions: {
    id: string;
    item: string;
    amount: number;
    time: string;
    category?: string;
  }[];
}
