export const validators = {
  fullName: (v) =>
    /^[\p{L}\s'.-]{2,100}$/u.test(v.trim()) ? null : 'Please enter your full name (letters only).',
  studentNumber: (v) =>
    /^\d{8}$/.test(v.trim()) ? null : 'Student number must be 8 digits.',
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : 'Please enter a valid email address.',
  phoneNumber: (v) =>
    /^(\+27|0)\d{9}$/.test(v.trim()) ? null : 'Enter a valid South African number, e.g. 0712345678.',
};