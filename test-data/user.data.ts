// Demobank accepts any login and password of at least 8 characters.
// Values can be overridden with environment variables (e.g. in CI).
export const user = {
  login: process.env.DEMOBANK_LOGIN ?? 'MUSZ1234',
  password: process.env.DEMOBANK_PASSWORD ?? 'musz5678',
  displayName: 'Jan Demobankowy',
};

export const tooShort = {
  login: 'tester',
  password: '1234',
};
