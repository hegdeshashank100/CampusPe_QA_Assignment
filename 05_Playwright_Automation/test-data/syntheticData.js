module.exports = {
  syntheticUser: {
    name: 'QA Synthetic Candidate',
    mobileValidFormat: '9000000000',
    mobileShort: '12345',
    mobileAlpha: 'abcdefghij',
    emailNonExistent: 'qa.synthetic.nonexistent.2026@example.test',
    emailMalformed: 'qa-invalid-email',
    passwordValidLen: 'QaTest!2026#Valid',
    passwordShort: 'Ab1!',
    passwordLong: 'A'.repeat(65),
  },
  jobSearch: {
    keyword: 'React',
    location: 'Bengaluru',
    noMatch: 'zzzzqqqq9999nonexistentrole',
  },
};
