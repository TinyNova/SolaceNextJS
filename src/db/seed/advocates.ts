const specialtiesData = [
  { id: 1, name: 'Bipolar' },
  { id: 2, name: 'LGBTQ' },
  { id: 3, name: 'Medication/Prescribing' },
  { id: 4, name: 'Suicide History/Attempts' },
  {
    id: 5,
    name: 'General Mental Health (anxiety, depression, stress, grief, life transitions)',
  },
  { id: 6, name: "Men's issues" },
  { id: 7, name: 'Relationship Issues (family, friends, couple, etc)' },
  { id: 8, name: 'Trauma & PTSD' },
  { id: 9, name: 'Personality disorders' },
  { id: 10, name: 'Personal growth' },
  { id: 11, name: 'Substance use/abuse' },
  { id: 12, name: 'Pediatrics' },
  {
    id: 13,
    name: "Women's issues (post-partum, infertility, family planning)",
  },
  { id: 14, name: 'Chronic pain' },
  { id: 15, name: 'Weight loss & nutrition' },
  { id: 16, name: 'Eating disorders' },
  { id: 17, name: 'Diabetic Diet and nutrition' },
  { id: 18, name: 'Coaching (leadership, career, academic and wellness)' },
  { id: 19, name: 'Life coaching' },
  { id: 20, name: 'Obsessive-compulsive disorders' },
  { id: 21, name: 'Neuropsychological evaluations & testing (ADHD testing)' },
  { id: 22, name: 'Attention and Hyperactivity (ADHD)' },
  { id: 23, name: 'Sleep issues' },
  { id: 24, name: 'Schizophrenia and psychotic disorders' },
  { id: 25, name: 'Learning disorders' },
  { id: 26, name: 'Domestic abuse' },
];

const citiesData = [
  { id: 1, name: 'New York' },
  { id: 2, name: 'Los Angeles' },
  { id: 3, name: 'Chicago' },
  { id: 4, name: 'Houston' },
  { id: 5, name: 'Phoenix' },
  { id: 6, name: 'Philadelphia' },
  { id: 7, name: 'San Antonio' },
  { id: 8, name: 'San Diego' },
  { id: 9, name: 'Dallas' },
  { id: 10, name: 'San Jose' },
  { id: 11, name: 'Austin' },
  { id: 12, name: 'Jacksonville' },
  { id: 13, name: 'Fort Worth' },
  { id: 14, name: 'Columbus' },
  { id: 15, name: 'Charlotte' },
  { id: 16, name: 'San Francisco' },
];

const degreesData = [
  { id: 1, name: 'MD' },
  { id: 2, name: 'PhD' },
  { id: 3, name: 'MSW' },
];

function getRandomSpecialtyIds() {
  const count = Math.floor(Math.random() * 24) + 1;
  const ids = specialtiesData.map((s) => s.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, count);
}

const advocateData = [
  {
    firstName: 'John',
    lastName: 'Doe',
    cityId: 1,
    degreeId: 1,
    yearsOfExperience: 10,
    phoneNumber: 5551234567,
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    cityId: 2,
    degreeId: 2,
    yearsOfExperience: 8,
    phoneNumber: 5559876543,
  },
  {
    firstName: 'Alice',
    lastName: 'Johnson',
    cityId: 3,
    degreeId: 3,
    yearsOfExperience: 5,
    phoneNumber: 5554567890,
  },
  {
    firstName: 'Michael',
    lastName: 'Brown',
    cityId: 4,
    degreeId: 1,
    yearsOfExperience: 12,
    phoneNumber: 5556543210,
  },
  {
    firstName: 'Emily',
    lastName: 'Davis',
    cityId: 5,
    degreeId: 2,
    yearsOfExperience: 7,
    phoneNumber: 5553210987,
  },
  {
    firstName: 'Chris',
    lastName: 'Martinez',
    cityId: 6,
    degreeId: 3,
    yearsOfExperience: 9,
    phoneNumber: 5557890123,
  },
  {
    firstName: 'Jessica',
    lastName: 'Taylor',
    cityId: 7,
    degreeId: 1,
    yearsOfExperience: 11,
    phoneNumber: 5554561234,
  },
  {
    firstName: 'David',
    lastName: 'Harris',
    cityId: 8,
    degreeId: 2,
    yearsOfExperience: 6,
    phoneNumber: 5557896543,
  },
  {
    firstName: 'Laura',
    lastName: 'Clark',
    cityId: 9,
    degreeId: 3,
    yearsOfExperience: 4,
    phoneNumber: 5550123456,
  },
  {
    firstName: 'Daniel',
    lastName: 'Lewis',
    cityId: 10,
    degreeId: 1,
    yearsOfExperience: 13,
    phoneNumber: 5553217654,
  },
  {
    firstName: 'Sarah',
    lastName: 'Lee',
    cityId: 11,
    degreeId: 2,
    yearsOfExperience: 10,
    phoneNumber: 5551238765,
  },
  {
    firstName: 'James',
    lastName: 'King',
    cityId: 12,
    degreeId: 3,
    yearsOfExperience: 5,
    phoneNumber: 5556540987,
  },
  {
    firstName: 'Megan',
    lastName: 'Green',
    cityId: 16,
    degreeId: 1,
    yearsOfExperience: 14,
    phoneNumber: 5559873456,
  },
  {
    firstName: 'Joshua',
    lastName: 'Walker',
    cityId: 14,
    degreeId: 2,
    yearsOfExperience: 9,
    phoneNumber: 5556781234,
  },
  {
    firstName: 'Amanda',
    lastName: 'Hall',
    cityId: 13,
    degreeId: 3,
    yearsOfExperience: 3,
    phoneNumber: 5559872345,
  },
];

const advocateSpecialtiesData = advocateData
  .map((_, advocateId) => {
    return getRandomSpecialtyIds().map((specialtyId) => ({
      advocateId: advocateId + 1,
      specialtyId,
    }));
  })
  .flat();

export {
  specialtiesData,
  citiesData,
  degreesData,
  advocateData,
  advocateSpecialtiesData,
};
