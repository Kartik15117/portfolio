import type { ProjectItem } from '../types/portfolio';
export const projects: ProjectItem[] = [
  {
    title: 'CareerMind',
    category: 'Full-stack AI',
    summary:
      'A career planning app that compares a student’s skills with a recommended role and builds a learning roadmap around the gaps.',
    images: [
      ['careermind.jpg', 'CareerMind landing page'],
      ['features.png', 'CareerMind feature overview'],
    ],
    stack: [
      'Python',
      'Flask',
      'Gemini API',
      'SQLite',
      'JavaScript',
      'HTML',
      'CSS',
      'Flask-Bcrypt',
      'python-dotenv',
    ],
    problem:
      'Students can list their skills but often struggle to decide which role to pursue and what to learn next.',
    implementation:
      'I built Flask routes for account creation, sign-in and analysis. The app extracts text from a PDF résumé or accepts typed skills, then asks Gemini for a career match, missing skills and a roadmap. Flask-Bcrypt hashes passwords and python-dotenv loads environment settings.',
    challenge:
      'Gemini can wrap JSON in Markdown. The parser strips code fences before reading the fields used by the results page.',
    result:
      'Students can review a recommendation and revisit previous matches and missing skills through their SQLite-backed history.',
    github: 'https://github.com/Kartik15117/AI-Career-Planning-System',
  },
  {
    title: 'Heart & Fitness Prediction',
    category: 'Machine learning',
    summary:
      'An educational web app for exploring heart disease risk estimates and fitness predictions from health and lifestyle inputs.',
    images: [['heart-disease.svg', 'Conceptual diagram of the classification workflow']],
    stack: [
      'Python',
      'FastAPI',
      'Streamlit',
      'Scikit-learn',
      'SQLite',
      'Pandas',
      'Git',
      'GitHub',
    ],
    problem:
      'How do different classifiers interpret the same clinical inputs, such as age, blood pressure and cholesterol?',
    implementation:
      'I built a Streamlit form and FastAPI endpoints for heart risk and fitness predictions. The heart form lets users choose logistic regression, a support vector machine or a random forest.',
    challenge:
      'The API has to reproduce the training data layout for a single form submission. It fills missing encoded columns, restores their order and applies the saved scaler to numeric features.',
    result:
      'The app returns model estimates and stores heart and fitness records in SQLite. Users can run the same inputs through different heart classifiers.',
    note: 'Educational use only. These estimates cannot diagnose disease or replace medical advice.',
    github: 'https://github.com/Kartik15117/heart-disease-prediction',
  },
  {
    title: 'Arduino Health Monitor',
    category: 'Embedded systems',
    summary:
      'A hardware prototype exploring how to display pulse and oxygen sensor readings on a small LCD.',
    images: [
      [
        'arduino-health.svg',
        'Conceptual diagram of the Arduino, MAX30100 and LCD connections',
      ],
    ],
    stack: ['Arduino UNO', 'C++', 'MAX30100', 'I²C LCD', 'Arduino IDE'],
    problem:
      'How can a small sensor display its output locally without a computer screen?',
    implementation:
      'I connected a MAX30100 module and an LCD to an Arduino UNO and wrote an embedded sketch to read the sensor and update the display.',
    challenge:
      'The sensor and display share an I²C bus. Wiring and device initialization both affect whether the board can communicate with each module.',
    result:
      'The prototype connects the sensor, controller and display on a breadboard. Sensor calibration and measurement accuracy remain unverified.',
    note: 'Experimental hardware only. Unsuitable for medical monitoring.',
  },
];
