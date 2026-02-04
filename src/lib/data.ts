import type { User, Course, Deadline, SubjectProgress, Alert, Subject, LibraryDoc, ServiceRequest } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { FileWarning, Banknote, CalendarCheck } from 'lucide-react';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl || '';
const qrCode = PlaceHolderImages.find(img => img.id === 'qr-code')?.imageUrl || '';

export const mockUser: User = {
  id: '1',
  name: 'Alexandre Dupont',
  studentId: 'GSI-01234',
  major: 'Informatique',
  level: 'S1',
  campus: 'GSI Analakely',
  email: 'alex.dupont@gsi.com',
  avatarUrl: userAvatar,
  qrCodeUrl: qrCode,
};

export const mockNextCourse = {
  name: 'Algorithmique & Structures de Données',
  time: '10:00 - 12:00',
  room: 'Salle 101',
  instructor: 'M. Rakoto',
};

export const mockDeadlines: Deadline[] = [
  { id: '1', type: 'assignment', title: 'Devoir #1 - Intro au Python', dueDate: '2024-07-25' },
  { id: '2', type: 'payment', title: 'Frais de scolarité - Juillet', dueDate: '2024-07-30', status: 'En attente' },
  { id: '3', type: 'assignment', title: 'Projet de groupe - UML', dueDate: '2024-08-05' },
];

export const mockProgress: SubjectProgress[] = [
  { id: '1', name: 'Mathématiques Discrètes', progress: 75 },
  { id: '2', name: 'Algorithmique', progress: 50 },
  { id: '3', name: 'Architecture des ordinateurs', progress: 90 },
  { id: '4', name: 'Marketing Digital', progress: 30 },
];

export const mockAlerts: Alert[] = [
  { id: '1', title: 'Absence non justifiée', description: 'Cours de Maths du 15/07', icon: CalendarCheck },
  { id: '2', title: 'Document manquant', description: 'Veuillez soumettre votre certificat de naissance.', icon: FileWarning },
  { id: '3', title: 'Paiement en retard', description: 'Les frais de scolarité de Juin sont impayés.', icon: Banknote },
];

export const mockTimetable: Course[] = [
  { id: '1', name: 'Mathématiques Discrètes', instructor: 'Mme. Vololona', time: '08:00 - 10:00', room: 'Salle 203', day: 1, color: 'bg-blue-200' },
  { id: '2', name: 'Algorithmique', instructor: 'M. Rakoto', time: '10:00 - 12:00', room: 'Salle 101', day: 1, color: 'bg-green-200' },
  { id: '3', name: 'Marketing Digital', instructor: 'Mme. Bako', time: '13:00 - 15:00', room: 'Salle 305', day: 2, color: 'bg-purple-200' },
  { id: '4', name: 'Architecture des ordinateurs', instructor: 'M. Faly', time: '08:00 - 10:00', room: 'Salle 201', day: 3, color: 'bg-red-200' },
  { id: '5', name: 'Comptabilité', instructor: 'M. Jean', time: '10:00 - 12:00', room: 'Salle 301', day: 4, color: 'bg-yellow-200' },
  { id: '6', name: 'Anglais des affaires', instructor: 'Ms. Smith', time: '13:00 - 15:00', room: 'Salle 102', day: 5, color: 'bg-indigo-200' },
];

export const mockSubjects: Pick<Subject, 'id' | 'name' | 'semester'>[] = [
  { id: '1', name: 'Mathématiques Discrètes', semester: 'S1' },
  { id: '2', name: 'Algorithmique & Structures de Données', semester: 'S1' },
  { id: '3', name: 'Architecture des ordinateurs', semester: 'S1' },
  { id: '4', name: 'Marketing Digital', semester: 'S1' },
  { id: '5', name: 'Comptabilité Analytique', semester: 'S1' },
  { id: '6', name: 'Anglais des affaires', semester: 'S1' },
];

export const mockSubjectDetails: Subject = {
  id: '1',
  name: 'Algorithmique & Structures de Données',
  semester: 'S1',
  syllabus: 'Ce cours couvre les concepts fondamentaux des algorithmes, leur analyse de complexité, et les structures de données essentielles telles que les listes, piles, files, arbres et graphes.',
  materials: [
    { id: 'm1', title: 'Chapitre 1: Introduction.pdf', type: 'PDF', url: '#' },
    { id: 'm2', title: 'Vidéo: Tris rapides.mp4', type: 'Video', url: '#' },
    { id: 'm3', title: 'Slides: Graphes.pptx', type: 'Slides', url: '#' },
  ],
  assignments: [
    { id: 'a1', title: 'Devoir #1 - Intro au Python', dueDate: '2024-07-25', status: 'Graded', grade: '18/20' },
    { id: 'a2', title: 'Projet de groupe - UML', dueDate: '2024-08-05', status: 'Pending' },
  ],
  grades: [
    { id: 'g1', assessment: 'Devoir 1', score: 18, maxScore: 20 },
    { id: 'g2', assessment: 'Examen Intra', score: 15, maxScore: 20 },
  ],
  attendance: [
    { id: 'att1', date: '2024-07-01', status: 'Present' },
    { id: 'att2', date: '2024-07-08', status: 'Present' },
    { id: 'att3', date: '2024-07-15', status: 'Absent' },
  ]
};

export const mockLibraryDocs: LibraryDoc[] = [
    { id: 'lib1', title: 'Clean Code: A Handbook of Agile Software Craftsmanship', major: 'Informatique', semester: 'S1', subject: 'Algorithmique', type: 'Book', dateAdded: '2024-01-15' },
    { id: 'lib2', title: "Introduction to Algorithms, 3rd Edition", major: 'Informatique', semester: 'S1', subject: 'Algorithmique', type: 'Book', dateAdded: '2024-02-01' },
    { id: 'lib3', title: "The Impact of AI on Digital Marketing", major: 'Marketing', semester: 'S2', subject: 'Marketing Digital', type: 'Article', dateAdded: '2024-03-10' },
    { id: 'lib4', title: 'Examen Final - Comptabilité 2023', major: 'Gestion', semester: 'S1', subject: 'Comptabilité', type: 'Past Paper', dateAdded: '2024-04-05' },
];

export const mockServiceRequests: ServiceRequest[] = [
    { id: 'req1', type: 'Attestation', date: '2024-06-20', status: 'Validé' },
    { id: 'req2', type: 'Relevé de notes', date: '2024-07-01', status: 'En cours' },
    { id: 'req3', type: 'Certificat de scolarité', date: '2024-05-10', status: 'Refusé' },
];
