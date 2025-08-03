export const FACULTIES = [
  { code: "FENG", name: "Faculty of Engineering" },
  { code: "FNAS", name: "Faculty of Natural & Applied Sciences" },
  { code: "FABE", name: "Faculty of Architecture & Built Environment" },
  { code: "FBAE", name: "Faculty of Business & Applied Economics" }
] as const;

export const DEPARTMENTS = {
  FENG: [
    { code: "MECH", name: "Mechanical Engineering" },
    { code: "ELEC", name: "Electrical Engineering" },
    { code: "CIVL", name: "Civil Engineering" },
    { code: "MINE", name: "Mining Engineering" }
  ],
  FNAS: [
    { code: "COMP", name: "Computer Science" },
    { code: "MATH", name: "Mathematics" },
    { code: "PHYS", name: "Physics" },
    { code: "CHEM", name: "Chemistry" }
  ],
  FABE: [
    { code: "ARCH", name: "Architecture" },
    { code: "URPL", name: "Urban Planning" }
    // Add more departments as needed
  ],
  FBAE: [
    { code: "ACCT", name: "Accounting" },
    { code: "ECON", name: "Economics" }
    // Add more departments as needed
  ]
} as const;

export const SEMESTERS = [
  "Semester 1",
  "Semester 2"
] as const;

export type FacultyCode = typeof FACULTIES[number]["code"];
export type DepartmentCode = typeof DEPARTMENTS[FacultyCode][number]["code"];
