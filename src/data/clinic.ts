export type Service = { id: string; name: string; description: string; hue: number }
export type Doctor = { id: string; name: string; specialty: string; bio: string; hue: number }

export const services: Service[] = [
  { id: 's1', name: 'General Consultation', description: 'Routine check-ups and general health consultations for all ages.', hue: 195 },
  { id: 's2', name: 'Pediatric Care', description: 'Dedicated care for infants, children, and adolescents.', hue: 170 },
  { id: 's3', name: 'Cardiology', description: 'Heart health screening, diagnostics, and ongoing care.', hue: 350 },
  { id: 's4', name: 'Dermatology', description: 'Skin, hair, and nail conditions treated by experienced specialists.', hue: 25 },
  { id: 's5', name: 'Physiotherapy', description: 'Rehabilitation and physical therapy for injury and chronic pain.', hue: 210 },
  { id: 's6', name: 'Diagnostic Lab', description: 'On-site lab testing with fast, reliable results.', hue: 260 },
]

export const doctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Anjali Rao', specialty: 'General Physician', bio: 'Focused on preventive care and long-term patient relationships.', hue: 195 },
  { id: 'd2', name: 'Dr. Suresh Pillai', specialty: 'Cardiologist', bio: 'Specializes in early detection and management of heart conditions.', hue: 350 },
  { id: 'd3', name: 'Dr. Fatima Khan', specialty: 'Pediatrician', bio: 'Over a decade of experience caring for children of all ages.', hue: 170 },
  { id: 'd4', name: 'Dr. Vivek Nair', specialty: 'Dermatologist', bio: 'Specializes in both clinical and cosmetic dermatology.', hue: 25 },
]

// Fictional clinic staff and content, created for this concept demo only.
