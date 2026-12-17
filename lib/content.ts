export const SITE = {
  name: 'EducationAdda',
  teacher: 'Vikash Sir',
  addressLines: ["Near St. Mary's Public School", 'Sujawapur, Muzaffarpur', 'Bihar, India'],
  mapUrl: 'https://maps.app.goo.gl/PQRYgC88a1evZnJ49',
}

export type Course = {
  key: '8' | '9' | '10' | '11' | '12'
  label: string
  title: string
  focus: string
  description: string
  features: string[]
  image: string
}

export const COURSES: Course[] = [
  {
    key: '8',
    label: '8th',
    title: 'Strong Basics',
    focus: 'Foundation year',
    description:
      'Build a strong foundation in Mathematics, Science, English and other school subjects with concept-based teaching and regular practice.',
    features: ['Doubt clearing sessions', 'Concept-based learning', 'Regular practice'],
    image: '/images/courses-1.jpg',
  },
  {
    key: '9',
    label: '9th',
    title: 'Class 10 Ready',
    focus: 'Pre-board year',
    description:
      'Get a head start on board syllabus with NCERT-based learning, steady tests and daily classes that keep concepts fresh.',
    features: ['NCERT-based learning', 'Regular tests & practice', '2 hours daily classes'],
    image: '/images/courses-1.jpg',
  },
  {
    key: '10',
    label: '10th',
    title: 'Board Exam Prep',
    focus: 'Board year',
    description:
      'Focused board exam preparation with NCERT-based learning, important questions, regular tests, doubt clearing and proper subject guidance.',
    features: ['NCERT + PYQ practice', 'Success-focused guidance', 'CBSE & Bihar Board, English medium'],
    image: '/images/courses-2.jpg',
  },
  {
    key: '11',
    label: '11th',
    title: 'In-Depth Concepts',
    focus: 'Senior secondary',
    description:
      'Develop strong subject knowledge through detailed explanations, concept clarity, regular practice and practical learning in Physics and Chemistry.',
    features: ['Advanced subject preparation', 'Regular tests & assignments', 'Class 12 foundation building'],
    image: '/images/courses-3.jpg',
  },
  {
    key: '12',
    label: '12th',
    title: 'Board Mastery',
    focus: 'Final board year',
    description:
      'Concept mastery, chapter-wise revision and mock tests with performance analysis to walk into the board exam fully prepared.',
    features: [
      'Concept mastery & doubt sessions',
      'Chapter-wise revision & important questions',
      'Mock tests & performance analysis',
    ],
    image: '/images/courses-3.jpg',
  },
]

export function whatsappLink(number: string, message: string) {
  const digits = number.replace(/\D/g, '')
  const full = digits.length === 10 ? `91${digits}` : digits
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`
}

export function joinMessage(course: Course, admissionOpen: boolean) {
  return admissionOpen
    ? `Hello Vikash Sir, I want to join the Class ${course.label} batch (${course.title}) at EducationAdda. Please share the admission process, batch timing and fee details.`
    : `Hello Vikash Sir, I am interested in the Class ${course.label} batch at EducationAdda. Please inform me when the next admission opens.`
}

export function formatRupees(value: string) {
  const n = Number(value)
  if (!Number.isFinite(n)) return value
  return new Intl.NumberFormat('en-IN').format(n)
}
