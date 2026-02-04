import { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  studentId: string;
  class: string;
  filiere: string;
  campus: string;
  email: string;
  avatarUrl: string;
  qrCodeUrl: string;
  about: string;
};

export type Course = {
  id: string;
  name: string;
  instructor: string;
  time: string;
  room: string;
  day: number; // 0 for Sunday, 1 for Monday, etc.
  color: string;
};

export type Task = {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  status: 'In Progress' | 'To Do' | 'Done';
  progress?: number;
  comments?: number;
};

export type SubjectProgress = {
  id: string;
  name: string;
  progress: number;
};

export type Alert = {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
};

export type Subject = {
  id: string;
  name: string;
  semester: string;
  syllabus: string;
  materials: Material[];
  assignments: Assignment[];
  grades: Grade[];
  attendance: Attendance[];
};

export type Material = {
  id: string;
  title: string;
  type: 'PDF' | 'Video' | 'Slides';
  url: string;
};

export type Assignment = {
  id: string;
  title: string;
  dueDate: string;
  status: 'Submitted' | 'Pending' | 'Graded';
  grade?: string;
};

export type Grade = {
  id: string;
  assessment: string;
  score: number;
  maxScore: number;
};

export type Attendance = {
  id: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
};

export type LibraryDoc = {
    id: string;
    title: string;
    major: string;
    semester: string;
    subject: string;
    type: 'Book' | 'Article' | 'Past Paper';
    dateAdded: string;
}

export type ServiceRequest = {
    id: string;
    type: 'Attestation' | 'Relevé de notes' | 'Certificat de scolarité';
    date: string;
    status: 'En cours' | 'Validé' | 'Refusé';
}

export type PaymentHistory = {
  id: string;
  month: string;
  amount: number;
  status: 'Payé' | 'En retard';
  date: string;
  receiptUrl: string;
};

export type CareerOpportunity = {
  id: string;
  title: string;
  company: string;
  type: 'Stage' | 'Offre';
  url: string;
};

export type DevelopedSkill = {
  id:string;
  name: string;
  level: number; // as a percentage
}

export type UpcomingActivity = {
    id: string;
    title: string;
    date: string;
    description: string;
    icon: LucideIcon;
};

export type Reminder = {
  id: string;
  title: string;
  time: string; // "HH:MM"
  active: boolean;
};
