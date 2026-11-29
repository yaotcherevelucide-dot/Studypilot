import { useState } from 'react';

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'ar', label: 'العربية', flag: '🌍' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'sw', label: 'Kiswahili', flag: '🌍' },
];

const subjects = [
  { name: 'Mathématiques', detail: '12 leçons · 8 exercices', icon: '∑', color: 'lavender', progress: 72 },
  { name: 'Sciences', detail: '9 leçons · 5 exercices', icon: '⚛', color: 'mint', progress: 48 },
  { name: 'Français', detail: '15 leçons · 11 exercices', icon: 'Aa', color: 'peach', progress: 86 },
  { name: 'Histoire-géo', detail: '7 leçons · 4 exercices', icon: '◎', color: 'blue', progress: 35 },
];

const quizQuestions = [
  { question: 'Combien font ¾ + ¼ ?', choices: ['1', '½', '4/8'], answer: 0, note: 'Les dénominateurs sont identiques : 3/4 + 1/4 = 4/4 = 1.' },
  { question: 'Quel est le résultat de 6 × 7 ?', choices: ['36', '42', '48'], answer: 1, note: '6 groupes de 7 font 42.' },
  { question: 'Quelle fraction est égale à ½ ?', choices: ['2/3', '3/6', '4/6'], answer: 1, note: 'On multiplie le numérateur et le dénominateur de 1/2 par 3 : 3/6.' },
];

function detectLanguage() {
  const browserLanguage = typeof navigator === 'undefined' ? 'fr' : navigator.language.slice(0, 2).toLowerCase();
  return languages.some((language) => language.code === browserLanguage) ? browserLanguage : 'fr';
}

function App() {
  const [activePage, setActivePage] = useState('Accueil');
  const [language, setLanguage] = useState(detectLanguage);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);

  const askQuestion = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { role: 'student', text }, {
      role: 'assistant',
      text: 'Merci pour ta question ! L’assistant est en mode démonstration : ses réponses pédagogiques seront disponibles dès que le service IA sécurisé sera configuré.',
    }]);
    setDraft('');
  };

  const choosePage = (page) => setActivePage(page);
  const currentQuestion = quizQuestions[questionIndex];
  const selectedLanguage = languages.find((item) => item.code === language) ?? languages[0];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#accueil" onClick={() => choosePage('Accueil')} aria-label="StudyPilot, accueil">
          <span className="brand-mark">S<span>✦</span></span>
          <span>study<span className="brand-light">pilot</span></span>
        </a>
        <div className="side-label">MENU</div>
        <nav className="nav-list" aria-label="Navigation principale">
          {[
            ['Accueil', '⌂'], ['Assistant IA', '✳'], ['Mes matières', '▤'], ['Quiz & examens', '☷'],
          ].map(([label, icon]) => (
            <button key={label} className={`nav-item ${activePage === label ? 'active' : ''}`} onClick={() => choosePage(label)}>
              <span className="nav-icon">{icon}</span>{label}{label === 'Assistant IA' && <span className="nav-new">IA</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="streak-card"><span className="streak-icon">✦</span><div><strong>Ton rythme</strong><p>Un petit pas chaque jour.</p></div></div>
          <button className={`nav-item ${activePage === 'Mon espace' ? 'active' : ''}`} onClick={() => choosePage('Mon espace')}><span className="nav-icon">◉</span>Mon espace</button>
          <div className="profile"><div className="avatar">É</div><div><strong>Élève</strong><span>Mon espace personnel</span></div><span className="profile-menu">···</span></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Espace élève <span>/</span> <strong>{activePage}</strong></div>
          <div className="top-actions">
            <label className="language-select" aria-label="Langue de travail"><span>{selectedLanguage.flag}</span><select value={language} onChange={(event) => setLanguage(event.target.value)}>{languages.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select><span className="select-chevron">⌄</span></label>
            <button className="icon-button" aria-label="Notifications">♧<i /></button>
          </div>
        </header>

        <div className="content">
          {activePage === 'Accueil' && <>
            <section className="welcome-row"><div><div className="eyebrow">TON ESPACE D’APPRENTISSAGE</div><h1>Tu vas y arriver, <span>élève.</span> <span className="wave">✦</span></h1><p className="subtitle">Chaque question est une occasion de progresser. On commence ?</p></div><div className="date-chip"><span>☼</span> Un jour à la fois</div></section>
            <section className="hero-card"><div className="hero-copy"><span className="hero-pill"><span>✦</span> TON ASSISTANT D’ÉTUDE</span><h2>Comprendre, c’est<br />déjà réussir.</h2><p>Pose une question, révise une notion ou demande de l’aide pour un exercice.</p><button className="primary-button" onClick={() => choosePage('Assistant IA')}>Discuter avec l’assistant <span>→</span></button></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-book">✦<span>✎</span></div><span className="float-star star-one">✦</span><span className="float-star star-two">✧</span><span className="float-dot">·</span><div className="art-note">Une idée à la fois !</div></div></section>
            <section className="stats-grid" aria-label="Résumé de progression"><div className="stat-card"><span className="stat-icon lavender">◷</span><div><span className="stat-label">TEMPS D’ÉTUDE</span><strong>2h 40</strong><small>cette semaine</small></div><span className="stat-trend">↗</span></div><div className="stat-card"><span className="stat-icon peach">✦</span><div><span className="stat-label">JOURS CONSÉCUTIFS</span><strong>3 jours</strong><small>bravo pour ta régularité</small></div></div><div className="stat-card"><span className="stat-icon mint">✓</span><div><span className="stat-label">LEÇONS TERMINÉES</span><strong>8 leçons</strong><small>continue comme ça</small></div></div></section>
            <section className="section-heading"><div><div className="eyebrow">TON PARCOURS</div><h2>Reprends là où tu en étais</h2></div><button className="text-button" onClick={() => choosePage('Mes matières')}>Toutes les matières <span>→</span></button></section>
            <section className="subject-grid">{subjects.map((subject) => <button className="subject-card" key={subject.name} onClick={() => choosePage('Mes matières')}><div className={`subject-icon ${subject.color}`}>{subject.icon}</div><span className="subject-arrow">↗</span><h3>{subject.name}</h3><p>{subject.detail}</p><div className="progress-meta"><span>Progression</span><strong>{subject.progress}%</strong></div><div className="progress-track"><span style={{ width: `${subject.progress}%` }} /></div></button>)}</section>
            <section className="bottom-grid"><div className="continue-card"><div className="eyebrow">À REPRENDRE</div><h3>Les fractions, pas à pas</h3><p>Une petite révision pour bien comprendre.</p><button className="secondary-button" onClick={() => { setDraft('Peux-tu m’expliquer les fractions simplement ?'); choosePage('Assistant IA'); }}>Continuer la leçon <span>→</span></button><span className="continue-decoration">½</span></div><div className="quiz-teaser"><div className="quiz-teaser-icon">☷</div><div><div className="eyebrow">PETIT DÉFI</div><h3>Prêt·e pour un quiz ?</h3><p>3 questions · environ 2 minutes</p><button className="text-button" onClick={() => choosePage('Quiz & examens')}>Jouer maintenant <span>→</span></button></div></div></section>
          </>}

          {activePage === 'Assistant IA' && <section className="work-panel"><div className="eyebrow">TON ASSISTANT D’ÉTUDE</div><h1>Qu’aimerais-tu comprendre ?</h1><p className="subtitle">Pose une question sur un cours ou un exercice. Tu peux aussi demander une explication plus simple.</p><div className="chat-box"><div className="chat-welcome"><span className="chat-sparkle">✦</span><div><strong>Bonjour !</strong><p>Je suis prêt à t’aider à apprendre, une question à la fois.</p></div></div>{messages.map((message, index) => <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}><span className="message-avatar">{message.role === 'student' ? 'É' : '✦'}</span><p>{message.text}</p></div>)}<form className="chat-form" onSubmit={askQuestion}><label className="sr-only" htmlFor="question">Ta question</label><input id="question" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Écris ta question ici…" /><button className="send-button" type="submit" aria-label="Envoyer la question">↑</button></form></div><p className="demo-notice">Mode démonstration : aucune réponse générée par IA pour le moment.</p></section>}

          {activePage === 'Mes matières' && <section className="work-panel"><div className="eyebrow">TON PARCOURS</div><h1>Toutes tes matières</h1><p className="subtitle">Avance à ton rythme, une notion après l’autre.</p><div className="subject-grid expanded">{subjects.map((subject) => <button className="subject-card" key={subject.name} onClick={() => { setDraft(`Aide-moi à réviser ${subject.name.toLowerCase()}.`); choosePage('Assistant IA'); }}><div className={`subject-icon ${subject.color}`}>{subject.icon}</div><h3>{subject.name}</h3><p>{subject.detail}</p><div className="progress-meta"><span>Progression</span><strong>{subject.progress}%</strong></div><div className="progress-track"><span style={{ width: `${subject.progress}%` }} /></div></button>)}</div><p className="demo-notice">D’autres matières et programmes scolaires seront configurables selon ton pays et ton niveau.</p></section>}

          {activePage === 'Quiz & examens' && <section className="work-panel"><div className="eyebrow">PETIT DÉFI · QUESTION {questionIndex + 1} SUR {quizQuestions.length}</div><h1>Quiz de mathématiques</h1><p className="subtitle">Prends ton temps : l’important, c’est de comprendre.</p><div className="quiz-card"><div className="quiz-progress"><span style={{ width: `${((questionIndex + 1) / quizQuestions.length) * 100}%` }} /></div><h2>{currentQuestion.question}</h2><div className="answer-list">{currentQuestion.choices.map((choice, index) => <button key={choice} className={`answer-option ${selectedAnswer === index ? 'chosen' : ''} ${checked && index === currentQuestion.answer ? 'correct' : ''} ${checked && selectedAnswer === index && index !== currentQuestion.answer ? 'incorrect' : ''}`} onClick={() => !checked && setSelectedAnswer(index)}>{choice}<span>{checked && index === currentQuestion.answer ? '✓' : selectedAnswer === index ? '●' : '○'}</span></button>)}</div>{checked && <p className={`quiz-feedback ${selectedAnswer === currentQuestion.answer ? 'good' : 'try-again'}`}>{selectedAnswer === currentQuestion.answer ? 'Bien joué ! ' : 'On apprend en essayant. '}{currentQuestion.note}</p>}<button className="primary-button quiz-submit" disabled={selectedAnswer === null && !checked} onClick={() => { if (!checked) setChecked(true); else { setQuestionIndex((questionIndex + 1) % quizQuestions.length); setSelectedAnswer(null); setChecked(false); } }}>{checked ? 'Question suivante →' : 'Vérifier ma réponse'}</button></div></section>}

          {activePage === 'Mon espace' && <section className="work-panel"><div className="eyebrow">TON ESPACE PERSONNEL</div><h1>Tu progresses à ton rythme.</h1><p className="subtitle">Voici un aperçu de ton parcours d’apprentissage.</p><div className="profile-summary"><div className="avatar large">É</div><div><h2>Mon espace élève</h2><p>Langue de travail : {selectedLanguage.label}</p></div></div><div className="stats-grid profile-stats"><div className="stat-card"><span className="stat-icon lavender">◷</span><div><span className="stat-label">TEMPS D’ÉTUDE</span><strong>2h 40</strong><small>cette semaine</small></div></div><div className="stat-card"><span className="stat-icon mint">✓</span><div><span className="stat-label">LEÇONS TERMINÉES</span><strong>8 leçons</strong><small>sur toutes les matières</small></div></div></div><div className="continue-card subscription-card"><div className="eyebrow">ABONNEMENTS</div><h3>Les options payantes ne sont pas encore activées.</h3><p>Aucun paiement ni abonnement n’est collecté par cette version de démonstration.</p></div></section>}

          <footer className="footer"><span>Fait pour apprendre, partout. <span className="footer-heart">✦</span></span><span>StudyPilot · Version de démonstration</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
