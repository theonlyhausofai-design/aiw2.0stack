/**
 * Heart-Led Counseling: Website Intake Form (25 questions)
 *
 * HOW TO RUN
 * 1. Go to https://script.google.com and click "New project"
 * 2. Delete the starter code, paste this whole file
 * 3. Click Save, then Run (function: createHeartLedForm)
 * 4. Approve the Google permissions prompt
 * 5. Click "Execution log": copy the SEND link and the EDIT link
 *
 * The form lands in your Google Drive as "Heart-Led Counseling: Website Intake".
 */
function createHeartLedForm() {
  var form = FormApp.create('Heart-Led Counseling: Website Intake');

  form.setDescription(
    'Hi Charnetta! These questions help me build a website that sounds like you and brings in the right families. ' +
    'It takes about 10 minutes. Skip anything you are not sure about and we will cover it on our call.\n\n' +
    'Privacy note: please do not include any client names or client details in your answers.'
  );
  form.setConfirmationMessage(
    'Thank you! I will review your answers before our call. Next step: send your photos using the checklist I texted you.'
  );
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);

  // ---------- SECTION 1: PRACTICE BASICS ----------
  form.addSectionHeaderItem().setTitle('Practice Basics');

  form.addTextItem()
    .setTitle('1. Your name and best phone number')
    .setRequired(true);

  form.addTextItem()
    .setTitle('2. Business name exactly as you want it on the website')
    .setHelpText('Example: Heart-Led Counseling, Consulting, and Community')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('3. Do you own a website domain (web address)?')
    .setChoiceValues(['Yes', 'No', 'Not sure'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('4. If yes, what is the domain and where did you buy it?')
    .setHelpText('Example: heartledcounseling.com, bought on GoDaddy');

  form.addTextItem()
    .setTitle('5. Business email you want listed on the website');

  form.addParagraphTextItem()
    .setTitle('6. Office hours, including evenings and weekends');

  form.addParagraphTextItem()
    .setTitle('7. Which cities and areas do your clients come from?')
    .setHelpText('Example: Newport News, Hampton, Williamsburg, Yorktown, Fort Eustis');

  // ---------- SECTION 2: GOALS ----------
  form.addPageBreakItem().setTitle('Goals');

  form.addMultipleChoiceItem()
    .setTitle('8. What is the #1 thing you want this website to do?')
    .setChoiceValues([
      'Bring in more new clients',
      'Fill open spots for specific therapists',
      'Look more professional and trustworthy',
      'Make booking easier',
      'Help me hire therapists'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('9. Which clients do you want MORE of? (check all)')
    .setChoiceValues([
      'Children (3 to 12)',
      'Teens (13 to 17)',
      'Adults',
      'Families',
      'Military families',
      'Private pay clients',
      'Insurance clients'
    ])
    .showOtherOption(true);

  form.addParagraphTextItem()
    .setTitle('10. Which therapists have openings right now, and about how many spots each?');

  // ---------- SECTION 3: HOW CLIENTS FIND YOU ----------
  form.addPageBreakItem().setTitle('How Clients Find You');

  form.addCheckboxItem()
    .setTitle('11. How do new clients find you today? (check all)')
    .setChoiceValues([
      'Psychology Today',
      'Word of mouth',
      'Schools',
      'Pediatricians or doctors',
      'Insurance directory',
      'Google',
      'Facebook or Instagram'
    ])
    .showOtherOption(true);

  form.addMultipleChoiceItem()
    .setTitle('12. Do you have a Google Business Profile (shows on Google Maps)?')
    .setChoiceValues(['Yes, and I know the login', 'Yes, but I do not know the login', 'No', 'Not sure']);

  form.addParagraphTextItem()
    .setTitle('13. Links to your social media pages');

  // ---------- SECTION 4: SERVICES ----------
  form.addPageBreakItem().setTitle('Services');

  form.addCheckboxItem()
    .setTitle('14. Which services do you offer? (check all)')
    .setChoiceValues([
      'Play therapy',
      'Sand tray',
      'Expressive art therapy',
      'Talk therapy',
      'CBT',
      'DBT',
      'Family therapy',
      'Couples therapy',
      'Parent coaching',
      'School advocacy',
      'Telehealth'
    ])
    .showOtherOption(true);

  form.addCheckboxItem()
    .setTitle('15. Do you offer any of these? (check all)')
    .setChoiceValues([
      'Clinical supervision for counselors',
      'Consulting for schools or organizations',
      'Group therapy',
      'Community workshops or trainings',
      'Speaking events',
      'None of these'
    ])
    .showOtherOption(true);

  // ---------- SECTION 5: TEAM ----------
  form.addPageBreakItem().setTitle('Your Team');

  form.addParagraphTextItem()
    .setTitle('16. List your team: name, credentials, and specialties for each person')
    .setHelpText('Example: Jane Doe, LPC, play therapy and anxiety, ages 5 to 17, in-person and telehealth');

  form.addMultipleChoiceItem()
    .setTitle('17. Does your team have written bios?')
    .setChoiceValues([
      'Yes, all of them',
      'Some of them',
      'No, please write them for us'
    ]);

  form.addMultipleChoiceItem()
    .setTitle('18. Are you hiring? Do you want a careers page?')
    .setChoiceValues(['Yes, hiring now', 'Maybe later', 'No']);

  // ---------- SECTION 6: BOOKING AND FEES ----------
  form.addPageBreakItem().setTitle('Booking and Fees');

  form.addCheckboxItem()
    .setTitle('19. How do new clients book today? (check all)')
    .setChoiceValues(['Phone call', 'Email', 'TherapyNotes portal', 'Psychology Today form'])
    .showOtherOption(true);

  form.addTextItem()
    .setTitle('20. Your TherapyNotes new client or portal link (if you have one)');

  form.addCheckboxItem()
    .setTitle('21. Confirm the insurance you accept today (check all)')
    .setChoiceValues([
      'Aetna',
      'Anthem / HealthKeepers',
      'Blue Cross Blue Shield',
      'Carelon',
      'ChampVA',
      'Cigna / Evernorth',
      'Medicaid',
      'Optum',
      'Sentara',
      'TRICARE',
      'UnitedHealthcare',
      'HSA / FSA cards'
    ])
    .showOtherOption(true);

  form.addMultipleChoiceItem()
    .setTitle('22. Do you want session prices shown on the website?')
    .setChoiceValues(['Yes, show prices', 'No, say "contact us for rates"', 'Not sure']);

  // ---------- SECTION 7: BRAND AND LAUNCH ----------
  form.addPageBreakItem().setTitle('Brand and Launch');

  form.addMultipleChoiceItem()
    .setTitle('23. Do you have a logo and brand colors?')
    .setChoiceValues([
      'Yes, logo and colors',
      'Logo only',
      'No, I need help with this'
    ]);

  form.addParagraphTextItem()
    .setTitle('24. Three words you want families to feel on your website, plus any websites you like the look of')
    .setHelpText('Example: safe, warm, hopeful. Paste links to sites you like.');

  form.addDateItem()
    .setTitle('25. When do you want the website live?');

  Logger.log('SEND THIS LINK TO CLIENT: ' + form.getPublishedUrl());
  Logger.log('YOUR EDIT LINK: ' + form.getEditUrl());
}
