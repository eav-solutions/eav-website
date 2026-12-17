export default {
  slug: 'on-your-marks',
  name: 'On Your Marks',
  order: 4,
  icon: 'on-your-marks-icon.png',
  status: 'soon',
  platforms: ['Web'],
  // When it launches: status 'live' and the site's address here, which shows a "Go to On Your Marks" button.
  stores: { web: '' },
  summary: 'Exam revision for A level students (GCSE to follow), set up by their parents or tutors. A day-by-day plan to the exam, with exam-style answers marked like an examiner.',
  tagline: 'On your marks. Get set. Exam ready.',
  description: 'On Your Marks is an exam revision website for A level students, with GCSE to follow: a day-by-day plan for each student, with exam-style answers marked against mark schemes.',
  sections: [
    {
      title: 'How it works',
      intro: 'A parent, guardian or tutor sets it up; the student revises on their own phone or laptop.',
      points: [
        '<strong>Add your students</strong>, choose their subjects and enter their exam date. Each gets a plan spread across the days they have.',
        '<strong>Notes written to the exam board\'s specification</strong>, recall questions with marks, exam-style questions and timed practice papers.',
        '<strong>Answers marked straight away</strong> against a mark scheme, with advice on what earned marks and what was missing.',
        '<strong>See where marks go:</strong> progress by topic, and whether marks are lost on knowledge or on how answers are written.',
      ],
    },
    {
      title: 'Paying',
      intro: 'No subscription: revision is seasonal.',
      points: [
        'The <strong>first session of every course is free</strong>, with some marked answers, so you can see the marking first.',
        'A <strong>pass per course</strong> lasts until the end of that exam season, bought once by the parent or tutor.',
      ],
    },
  ],
  support: [
    ['How does my child sign in?', '<p>From your Students page, choose <strong>Set up a device</strong>. It shows a one-time code that works for 24 hours. Your child enters it on their own phone or laptop, and that device then stays signed in as them. They don\'t need an email address or password.</p>'],
    ['Can my child buy anything?', '<p>No. Only the parent, guardian or tutor who set up the account can unlock courses. A student\'s device can study and change their own plan, but can\'t buy anything or see other students.</p>'],
    ['Is it linked to the exam boards?', '<p>No. On Your Marks is independent and isn\'t affiliated with, or endorsed by, any exam board. Board names and specification codes are used only to show which course each subject follows.</p>'],
  ],
  // A summary for the "coming soon" stage. Before launch, replace it with (or link to) On Your Marks' full privacy policy,
  // checked by a solicitor, and update privacyUpdated in content/site.mjs.
  privacy: [
    '<strong>Accounts are for adults.</strong> A parent, guardian or tutor signs up with an email address and password, and adds their students. For each student we keep only a first name or nickname, whether they\'re taking GCSE or A level, and optionally their year group: no surname, email address or date of birth.',
    '<strong>What we store:</strong> each student\'s subjects, exam date, plan, progress and written answers, so they can carry on from any device and their parent or tutor can see how they\'re doing. It\'s stored with our database provider, Supabase.',
    '<strong>Marking:</strong> to mark an answer, our server sends the question, its mark scheme and the student\'s answer to Anthropic\'s Claude. The student\'s name and the account\'s email aren\'t sent.',
    '<strong>Payments</strong> are handled by Stripe. We never see card details; we keep a record of which courses were bought, for which student.',
    '<strong>Cookies:</strong> only those needed to keep you signed in. No adverts and no analytics.',
    'On Your Marks isn\'t open yet. A full privacy policy will be published here before it launches.',
  ],
};
