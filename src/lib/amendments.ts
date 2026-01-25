export const AMENDMENT_NAMES: Record<string, string> = {
  "1": "1st Amendment (Speech, Religion, Press)",
  "2": "2nd Amendment (Right to Bear Arms)",
  "4": "4th Amendment (Search & Seizure)",
  "5": "5th Amendment (Due Process, Self-Incrimination)",
  "6": "6th Amendment (Right to Counsel)",
  "8": "8th Amendment (Cruel & Unusual Punishment)",
  "10": "10th Amendment (States' Rights)",
  "13": "13th Amendment (Abolition of Slavery)",
  "14": "14th Amendment (Equal Protection)",
  "15": "15th Amendment (Voting Rights)",
};

export function getAmendmentName(amendment: string): string {
  return AMENDMENT_NAMES[amendment] || `Amendment ${amendment}`;
}
