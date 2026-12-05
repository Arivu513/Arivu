import { syncKeyToServer, resetKeyOnServer } from './apiSync.js';

const RESOURCES_STORAGE_KEY = 'arivu_resources_v1';

export const RESOURCE_TYPES = ['Videos', 'Concepts & Tools', 'Sayings & Reflections', 'Downloads'];
export const RESOURCE_AUDIENCES = ['Businesses', 'Individuals', 'Educators'];

export const DEFAULT_RESOURCES = [
  {
    id: 'vid-grounding',
    type: 'Videos',
    audience: 'Individuals',
    title: '5-Minute Grounding Practice for Busy Days',
    whoFor: 'For individuals navigating daily overwhelm, anxiety, or work stress.',
    desc: 'A short guided breathing and sensory reset shared in individual therapy sessions.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-exam-stress',
    type: 'Videos',
    audience: 'Educators',
    title: 'Supporting Students Through Exam & Career Pressure',
    whoFor: 'For educators, school counsellors, and parents of teens.',
    desc: 'Practical ways to foster calm communication and emotional safety during academic milestones.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'vid-ei-managers',
    type: 'Videos',
    audience: 'Businesses',
    title: 'Emotional Intelligence for People Managers',
    whoFor: 'For HR leads, founders, and team managers.',
    desc: 'How self-awareness and empathetic listening build psychological safety at work.',
    url: 'https://www.youtube.com/@ArivuJayanti',
  },
  {
    id: 'concept-strokes',
    type: 'Concepts & Tools',
    audience: 'Individuals',
    title: 'The Concept of Strokes (Transactional Analysis)',
    desc: 'In TA, a "stroke" is any unit of recognition—a smile, a thank-you, or genuine listening. Understanding recognition hunger helps us give and receive healthy appreciation.',
    to: '/blog',
  },
  {
    id: 'concept-ego-states',
    type: 'Concepts & Tools',
    audience: 'Businesses',
    title: 'Parent, Adult & Child Ego States in Workplace Communication',
    desc: 'A plain-language TA tool for noticing whether you are reacting from habit ("Parent/Child") or responding thoughtfully in the present ("Adult").',
    to: '/for-businesses#team-effectiveness',
  },
  {
    id: 'concept-90-10',
    type: 'Concepts & Tools',
    audience: 'Educators',
    title: 'The 90/10 Principle in Everyday Life',
    desc: 'Ten percent of life is what happens to us; ninety percent is how we respond. A simple reflection tool for classrooms, homes, and stressful days.',
    to: '/blog',
  },
  {
    id: 'quote-1',
    type: 'Sayings & Reflections',
    audience: 'Individuals',
    title: 'See With Awareness',
    quote: '“See with awareness: yourself and life, clearly and kindly.”',
    author: 'ARIVU · See | Feel | Shine',
  },
  {
    id: 'quote-2',
    type: 'Sayings & Reflections',
    audience: 'Individuals',
    title: 'Stay Calm & Be There',
    quote: '“Stay calm, do your best without expectation, and be genuinely there for others.”',
    author: 'ARIVU · Founding Belief',
  },
  {
    id: 'quote-3',
    type: 'Sayings & Reflections',
    audience: 'Businesses',
    title: 'Empowered Managers',
    quote: '“Empowered managers inspire engaged, fulfilled teams.”',
    author: 'ARIVU · Leadership Coaching',
  },
  {
    id: 'dl-hr-checklist',
    type: 'Downloads',
    audience: 'Businesses',
    requiresEmail: true,
    title: 'Team-Wellbeing Checklist for HR',
    desc: 'A practical 12-point audit for HR and L&D leaders to spot burnout signals early and build psychologically safe team rituals.',
    downloadContent:
      'ARIVU - TEAM-WELLBEING CHECKLIST FOR HR\n=====================================\n1. Regular 1:1 check-ins focused on workload and clarity.\n2. Clear boundaries around after-hours messaging.\n3. Manager training in empathetic listening & psychological safety.\n4. Confidential employee support pathways.\n5. Quarterly stress & burnout pulse surveys.\n\nContact Arivu: arivujrp@gmail.com | +91 99025 91332',
    fileName: 'Arivu-Team-Wellbeing-Checklist-HR.txt',
  },
  {
    id: 'dl-mood-checkin',
    type: 'Downloads',
    audience: 'Individuals',
    requiresEmail: false,
    title: 'Weekly Reflection & Mood Check-In Worksheet',
    desc: 'A gentle printable guide for tracking energy, sleep, emotional triggers, and self-care moments.',
    downloadContent:
      'ARIVU - WEEKLY REFLECTION & MOOD CHECK-IN\n=========================================\n- What gave me energy this week?\n- What drained me or triggered stress?\n- One boundary I want to honour next week:\n- One small act of kindness toward myself:\n\nSee | Feel | Shine — Arivu, Bengaluru',
    fileName: 'Arivu-Weekly-Reflection-Worksheet.txt',
  },
  {
    id: 'dl-classroom-calm',
    type: 'Downloads',
    audience: 'Educators',
    requiresEmail: false,
    title: 'Classroom Emotional Check-In Guide for Teachers',
    desc: 'Quick 3-minute grounding and emotional literacy prompts teachers can use before lessons or exams.',
    downloadContent:
      'ARIVU - CLASSROOM EMOTIONAL CHECK-IN GUIDE\n==========================================\n1. Two slow breaths together before starting class.\n2. One-word weather check-in (Sunny / Cloudy / Stormy).\n3. Normalise exam nerves as energy, not failure.\n\nArivu Educational Programmes — arivujrp@gmail.com',
    fileName: 'Arivu-Classroom-Checkin-Guide.txt',
  },
];

export function getResources() {
  try {
    const raw = localStorage.getItem(RESOURCES_STORAGE_KEY);
    if (!raw) return DEFAULT_RESOURCES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_RESOURCES;
  } catch {
    return DEFAULT_RESOURCES;
  }
}

export function saveResources(items) {
  localStorage.setItem(RESOURCES_STORAGE_KEY, JSON.stringify(items));
  syncKeyToServer(RESOURCES_STORAGE_KEY, items);
}

export function resetResources() {
  localStorage.removeItem(RESOURCES_STORAGE_KEY);
  resetKeyOnServer(RESOURCES_STORAGE_KEY);
  return DEFAULT_RESOURCES;
}
