/**
 * Generates a unique, human-readable code for a given module prefix.
 * Example: generateModuleCode("EMP") -> "EMP-482910"
 */
export function generateModuleCode(prefix: string): string {
  const cleanPrefix = prefix.trim().toUpperCase();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${cleanPrefix}-${randomDigits}`;
}
