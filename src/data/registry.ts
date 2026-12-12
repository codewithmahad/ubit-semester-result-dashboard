/**
 * @file src/data/registry.ts
 * @description Centralized registry of all active class sections in the portal.
 */

export interface ClassMetadata {
  id: string; // e.g. "bscs-2025-morning-b"
  program: string; // e.g. "BSCS"
  batch: string;
  shift: string;
  section: string; // e.g. "Section B"
  degree: string;
  cr: string;
  activeSemesters: string[];
  isLocked?: boolean;
  password?: string;
}

export const CLASS_REGISTRY: ClassMetadata[] = [
  {
    id: "bsse-2025-evening-a",
    program: "BSSE",
    batch: "2025",
    shift: "Evening",
    section: "Section A",
    degree: "Software Engineering",
    cr: "Kazim Hussain",
    activeSemesters: ["semester1", "semester2", "semester3"],
  },
  {
    id: "bsse-2025-morning-a",
    program: "BSSE",
    batch: "2025",
    shift: "Morning",
    section: "Section A",
    degree: "Software Engineering",
    cr: "Muhammad Tamjeed Hussain",
    activeSemesters: ["semester1", "semester2", "semester3", "semester4"],
  },
  {
    id: "bscs-2025-morning-b",
    program: "BSCS",
    batch: "2025",
    shift: "Morning",
    section: "Section B",
    degree: "Computer Science",
    cr: "Syed Azfar Abbas",
    activeSemesters: ["semester1", "semester2", "semester3"],
  },
  {
    id: "bsse-2025-evening-b",
    program: "BSSE",
    batch: "2025",
    shift: "Evening",
    section: "Section B",
    degree: "Software Engineering",
    cr: "ATTA UR REHMAN",
    activeSemesters: ["semester1", "semester2", "semester3"],
    isLocked: true,
    password: "5049",
  },
];
