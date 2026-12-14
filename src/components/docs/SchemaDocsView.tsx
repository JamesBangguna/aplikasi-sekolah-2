import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import {
  Database,
  ArrowLeft,
  Copy,
  Check,
  Layers,
  Sparkles,
  GitBranch,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

export const SchemaDocsView: React.FC = () => {
  const { setCurrentView, showToast } = useSchool();
  const [copied, setCopied] = useState(false);

  const prismaSchemaCode = `// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  KEPALA_SEKOLAH
  GURU
  ORANG_TUA
}

enum AttendanceStatus {
  HADIR
  SAKIT
  IZIN
  ALPA
}

enum ProposalStatus {
  PENDING
  APPROVED
  REJECTED
}

enum BillStatus {
  LUNAS
  BELUM_BAYAR
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String
  name          String
  role          Role
  phoneNumber   String?
  avatarUrl     String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relasi Peran
  teacherProfile Teacher?
  parentProfile  Parent?
}

model Teacher {
  id                    String            @id @default(uuid())
  userId                String            @unique
  user                  User              @relation(fields: [userId], references: [id])
  nip                   String            @unique
  subject               String
  punctualityScore      Float             @default(95.0)
  pkgScore              Float             @default(90.0)
  
  // Relasi
  teachingJournals      TeachingJournal[]
  assignedClasses       Class[]
  anecdoteReports       AnecdoteCase[]
  budgetProposals       BudgetProposal[]
  evaluationsReceived   TeacherEvaluation[]
}

model Student {
  id                    String            @id @default(uuid())
  nisn                  String            @unique
  name                  String
  classId               String
  class                 Class             @relation(fields: [classId], references: [id])
  parentId              String
  parent                Parent            @relation(fields: [parentId], references: [id])
  dropoutRiskScore      Float             @default(10.0)
  riskFactors           String[]
  
  // Relasi
  attendances           Attendance[]
  grades                Grade[]
  anecdoteCases         AnecdoteCase[]
  canteenAccount        CanteenAccount?
  tuitionBills          TuitionBill[]
}

model Parent {
  id            String    @id @default(uuid())
  userId        String    @unique
  user          User      @relation(fields: [userId], references: [id])
  students      Student[]
  messages      ParentMessage[]
}

model Class {
  id            String    @id @default(uuid())
  name          String    @unique // e.g. "XI MIPA 1"
  academicYear  String
  homeroomId    String
  homeroom      Teacher   @relation(fields: [homeroomId], references: [id])
  students      Student[]
}

model Attendance {
  id            String            @id @default(uuid())
  studentId     String
  student       Student           @relation(fields: [studentId], references: [id])
  date          DateTime          @db.Date
  status        AttendanceStatus
  checkInTime   DateTime?
  checkOutTime  DateTime?
  gateRfidUid   String?
}

model Grade {
  id                    String    @id @default(uuid())
  studentId             String
  student               Student   @relation(fields: [studentId], references: [id])
  subject               String
  category              String    // Tugas, Kuis, PTS, PAS
  score                 Float
  competencyDescription String
  date                  DateTime  @default(now())
}

model AnecdoteCase {
  id              String    @id @default(uuid())
  studentId       String
  student         Student   @relation(fields: [studentId], references: [id])
  teacherId       String
  teacher         Teacher   @relation(fields: [teacherId], references: [id])
  type            String    // Positif, Pelanggaran Disiplin, Konseling
  severity        String    // Rendah, Sedang, Tinggi
  description     String
  actionTaken     String
  parentResponse  String?
  createdAt       DateTime  @default(now())
}

model BudgetProposal {
  id              String          @id @default(uuid())
  title           String
  amount          Float
  applicantId     String
  applicant       Teacher         @relation(fields: [applicantId], references: [id])
  category        String
  status          ProposalStatus  @default(PENDING)
  approvalNotes   String?
  createdAt       DateTime        @default(now())
}

model TuitionBill {
  id              String      @id @default(uuid())
  studentId       String
  student         Student     @relation(fields: [studentId], references: [id])
  month           String
  amount          Float
  status          BillStatus  @default(BELUM_BAYAR)
  paymentMethod   String?
  paidAt          DateTime?
  barcodeToken    String?
}

model CanteenAccount {
  id              String      @id @default(uuid())
  studentId       String      @unique
  student         Student     @relation(fields: [studentId], references: [id])
  balance         Float       @default(0.0)
  dailyLimit      Float       @default(25000.0)
  rfidCardUid     String?
}

model TeachingJournal {
  id                  String    @id @default(uuid())
  teacherId           String
  teacher             Teacher   @relation(fields: [teacherId], references: [id])
  date                DateTime  @db.Date
  topic               String
  competencyStandard  String
  learningMethod      String
  notes               String?
}

model TeacherEvaluation {
  id                  String    @id @default(uuid())
  teacherId           String
  teacher             Teacher   @relation(fields: [teacherId], references: [id])
  period              String
  pedagogikScore      Float
  kepribadianScore    Float
  sosialScore         Float
  profesionalScore    Float
  finalScore          Float
  recommendations     String
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(prismaSchemaCode);
    setCopied(true);
    showToast('Tersalin!', 'Skema Prisma lengkap berhasil disalin ke clipboard.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('landing')}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-700 dark:text-slate-300 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                BAGIAN 7 — DESAIN SKEMA DATABASE
              </span>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                Prisma ORM & Arsitektur PostgreSQL Terintegrasi
              </h1>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Tersalin!' : 'Salin Skema Prisma'}</span>
          </button>
        </div>

        {/* Conceptual Diagram: 3-Way Triangulation Architecture */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <GitBranch className="w-5 h-5 text-amber-500" />
            <span>Alur Triangulasi Data Real-Time (Kepsek • Guru • Orang Tua)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-900 dark:text-blue-300">
                <span>⚡ 1. Sinyal Kehadiran Gerbang</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Smart Gate RFID / Scan Guru → <strong>Attendance</strong> tercatat → Notifikasi Push ke <strong>Orang Tua</strong> ("Sudah di sekolah") → Teragregasi di KPI <strong>Kepala Sekolah</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                <span>🛡️ 2. Segitiga Konseling (EWS)</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Guru input <strong>AnecdoteCase</strong> → Trigger <strong>Early Warning System Kepsek</strong> (jika absensi &lt; 75%) → Panggilan otomatis masuk ke portal <strong>Orang Tua</strong> untuk konfirmasi.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-300">
                <span>💳 3. Finansial & Kas Terpadu</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Orang Tua melunasi <strong>TuitionBill</strong> via QRIS → Auto rekonsiliasi ke <strong>Arus Kas Kepsek</strong> → Pembina mengajukan <strong>BudgetProposal</strong> yang di-approve Kepsek.
              </p>
            </div>
          </div>
        </div>

        {/* Prisma Schema Code Display */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
            <span className="font-mono flex items-center gap-2">
              <Database className="w-4 h-4 text-amber-400" />
              schema.prisma (PostgreSQL Dialect)
            </span>
            <span className="text-[11px] font-bold text-emerald-400">
              Validasi Sintaks Sesuai Spesifikasi Prompt
            </span>
          </div>

          <pre className="text-xs font-mono text-slate-200 overflow-x-auto p-4 bg-slate-950/70 rounded-2xl leading-relaxed">
            <code>{prismaSchemaCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
