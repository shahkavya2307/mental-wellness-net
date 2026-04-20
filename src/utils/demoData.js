import { getRecentDates } from './date.js'

const recentDates = getRecentDates(10)

export const demoData = {
  user: {
    name: 'Kavya',
    role: 'Student',
    focus: 'Exam prep + healthier routines',
  },
  habits: [
    {
      id: 'habit-sleep',
      name: 'Sleep before 11:30 PM',
      category: 'Recovery',
      color: '#0f766e',
      targetDays: 5,
      createdAt: new Date().toISOString(),
      completedDates: [recentDates[1], recentDates[2], recentDates[5], recentDates[6], recentDates[8]],
    },
    {
      id: 'habit-walk',
      name: '20 min walk',
      category: 'Movement',
      color: '#ea580c',
      targetDays: 4,
      createdAt: new Date().toISOString(),
      completedDates: [recentDates[0], recentDates[3], recentDates[4], recentDates[8]],
    },
    {
      id: 'habit-journal',
      name: 'Night reflection',
      category: 'Mindset',
      color: '#7c3aed',
      targetDays: 6,
      createdAt: new Date().toISOString(),
      completedDates: [recentDates[2], recentDates[3], recentDates[4], recentDates[6], recentDates[7], recentDates[9]],
    },
  ],
  moodLogs: [
    { id: 'm1', date: recentDates[0], mood: 6, energy: 5, stress: 7, sleepHours: 5.5, notes: 'Late sleep and assignment pressure.', tags: ['low sleep', 'deadline'] },
    { id: 'm2', date: recentDates[1], mood: 7, energy: 6, stress: 6, sleepHours: 7, notes: 'Felt steadier after sleeping early.', tags: ['good sleep', 'routine'] },
    { id: 'm3', date: recentDates[2], mood: 8, energy: 7, stress: 4, sleepHours: 7.5, notes: 'Focused study block went well.', tags: ['deep work', 'confidence'] },
    { id: 'm4', date: recentDates[3], mood: 5, energy: 4, stress: 8, sleepHours: 5, notes: 'Skipped walk and felt mentally crowded.', tags: ['skipped walk', 'overwhelm'] },
    { id: 'm5', date: recentDates[4], mood: 7, energy: 7, stress: 5, sleepHours: 6.5, notes: 'Walk helped reset mood after class.', tags: ['walk', 'reset'] },
    { id: 'm6', date: recentDates[5], mood: 4, energy: 3, stress: 9, sleepHours: 4.5, notes: 'Very anxious after a poor sleep night.', tags: ['anxiety', 'low sleep'] },
    { id: 'm7', date: recentDates[6], mood: 8, energy: 8, stress: 4, sleepHours: 8, notes: 'Early bedtime made a huge difference.', tags: ['good sleep', 'clarity'] },
    { id: 'm8', date: recentDates[7], mood: 6, energy: 6, stress: 5, sleepHours: 6.5, notes: 'Journaled and felt calmer.', tags: ['journal', 'calm'] },
    { id: 'm9', date: recentDates[8], mood: 9, energy: 8, stress: 3, sleepHours: 7.5, notes: 'Walk + sleep + lighter workload.', tags: ['walk', 'good sleep'] },
    { id: 'm10', date: recentDates[9], mood: 7, energy: 7, stress: 4, sleepHours: 7, notes: 'Strong close to the week.', tags: ['routine', 'progress'] },
  ],
  journalEntries: [
    {
      id: 'j1',
      date: recentDates[4],
      title: 'Small reset worked',
      content: 'I felt better after going for a short walk instead of pushing through frustration at my desk.',
      mood: 7,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'j2',
      date: recentDates[7],
      title: 'Journaling reduced noise',
      content: 'Writing for 10 minutes helped separate actual problems from vague anxiety.',
      mood: 6,
      createdAt: new Date().toISOString(),
    },
  ],
}
