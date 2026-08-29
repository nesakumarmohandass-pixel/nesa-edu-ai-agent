import Link from 'next/link';

const engines = [
  // Plan & Teach (7)
  { key: 'lesson', name: '5E Lesson Plan', icon: '📘', category: 'Plan & Teach', description: 'Complete 5E lesson plan with Bloom\'s mapping, Panchpadi alignment, and differentiation.' },
  { key: 'unit', name: 'Unit / Weekly Plan', icon: '🗓️', category: 'Plan & Teach', description: 'Period-by-period pacing guide for an entire chapter with assessment checkpoints.' },
  { key: 'annual', name: 'Annual Curriculum Map', icon: '📅', category: 'Plan & Teach', description: 'Full academic year planning with term-wise distribution & co-scholastic integration.' },
  { key: 'story', name: 'Story Hook & Real-life', icon: '📖', category: 'Plan & Teach', description: 'Engaging narrative hooks using Indian contexts, festivals, cricket, and daily life.' },
  { key: 'slides', name: 'Slide Deck Outline', icon: '🖥️', category: 'Plan & Teach', description: 'Slide-by-slide presentation structure with visuals and teacher narration notes.' },
  { key: 'ppt', name: 'Professional PPT', icon: '🎨', category: 'Plan & Teach', description: 'Production-grade presentation with detailed design specifications and layouts.' },
  { key: 'conceptmap', name: 'Concept Map', icon: '🕸️', category: 'Plan & Teach', description: 'Visual concept relationships, prerequisite dependencies, and learning pathways.' },

  // Create & Engage (9)
  { key: 'canvas', name: 'Interactive Canvas App', icon: '🎮', category: 'Create & Engage', description: 'Single-file HTML5 interactive learning app with games, timed quiz & certificate.' },
  { key: 'notebooklm', name: 'NotebookLM Studio', icon: '🎧', category: 'Create & Engage', description: 'Prompts for Google NotebookLM audio deep-dive podcasts, study guides, and FAQs.' },
  { key: 'image', name: 'AI Image Pack', icon: '🎨', category: 'Create & Engage', description: '8-10 detailed image generation prompts for diagrams, mascots, comics & infographics.' },
  { key: 'infographic', name: 'Infographic Studio', icon: '📊', category: 'Create & Engage', description: 'Visual data summaries, comparison charts, and timelines in Indian visual styles.' },
  { key: 'sim3d', name: '3D Simulation', icon: '🧊', category: 'Create & Engage', description: 'Three.js interactive 3D educational models with orbit controls and annotations.' },
  { key: 'video', name: 'Realistic Video Pack', icon: '🎬', category: 'Create & Engage', description: 'Storyboards and scripts formatted for Google Veo, Sora, and AI video generators.' },
  { key: 'games', name: 'Games & Activities', icon: '🧩', category: 'Create & Engage', description: 'Match-up, quiz, crossword, sorting, odd-one-out, and role-play activities.' },
  { key: 'project', name: 'Project-Based Learning', icon: '🔧', category: 'Create & Engage', description: 'Hands-on experiential PBL projects with NEP 2020 rubrics and vocational links.' },
  { key: 'lab', name: 'Lab & Experiment Guide', icon: '🔬', category: 'Create & Engage', description: 'Step-by-step practical experiments with safety, viva voce & virtual lab alternatives.' },

  // Practice & Assess (6)
  { key: 'worksheet', name: 'Worksheets · 3 Tiers', icon: '📝', category: 'Practice & Assess', description: 'Differentiated printable worksheets: Foundational, Standard, and Advanced tiers.' },
  { key: 'hots', name: 'HOTS Question Bank', icon: '🧠', category: 'Practice & Assess', description: '20+ questions across all 6 Bloom\'s levels, assertion-reasoning & case studies.' },
  { key: 'testpaper', name: 'Test Paper & Blueprint', icon: '📋', category: 'Practice & Assess', description: 'Formal CBSE/ICSE board-pattern test papers with marking schemes and blueprints.' },
  { key: 'revision', name: 'Revision One-Pager', icon: '🗂️', category: 'Practice & Assess', description: 'Quick-revision cheat sheets with key formulas, definitions, and flashcards.' },
  { key: 'examstrategy', name: 'Exam Strategy', icon: '🎯', category: 'Practice & Assess', description: 'Board exam pattern analysis, chapter weightage, and high-scoring strategy tips.' },
  { key: 'hpc', name: 'Holistic Progress Card', icon: '📊', category: 'Practice & Assess', description: 'NEP 2020 / PARAKH 360° student assessment covering cognitive & socio-emotional.' },

  // Support & Inclusion (4)
  { key: 'emerging', name: 'Emerging Learner Support', icon: '🌱', category: 'Support & Inclusion', description: 'Scaffolded micro-steps, multi-sensory explanations & regional language anchors.' },
  { key: 'accelerated', name: 'Accelerated Enrichment', icon: '🚀', category: 'Support & Inclusion', description: 'Olympiad extension challenges, research mini-projects, and creation challenges.' },
  { key: 'inclusive', name: 'Divyangjan Support', icon: '♿', category: 'Support & Inclusion', description: 'UDL adaptations for all 21 RPwD Act disabilities with assistive technology tips.' },
  { key: 'fln', name: 'Foundational Literacy', icon: '🔤', category: 'Support & Inclusion', description: 'NIPUN Bharat play-based phonics and number sense activities for Grades 1-3.' },

  // Connect (2)
  { key: 'parent', name: 'Parent Connect', icon: '👨‍👩‍👧', category: 'Connect', description: 'Parent communication letter with home reinforcement tips in Hindi, Tamil & English.' },
  { key: 'ptm', name: 'PTM Prep', icon: '🗣️', category: 'Connect', description: 'Structured parent-teacher meeting talking points with strength-based feedback.' },

  // Student-Facing (2)
  { key: 'tutor', name: 'Socratic Tutor', icon: '🎓', category: 'Student-Facing', description: 'Interactive AI tutor that guides through 3-tier scaffolded hints — never gives direct answers.' },
  { key: 'studyplan', name: 'Smart Study Planner', icon: '📆', category: 'Student-Facing', description: 'Personalized study schedule with spaced repetition, micro-goals & exam countdown.' },
];

const categories = ['Plan & Teach', 'Create & Engage', 'Practice & Assess', 'Support & Inclusion', 'Connect', 'Student-Facing'];

export default function HomePage() {
  return (
    <>
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <Link href="/" className="brand">
            <span>🏫 NESA EDU</span>
            <span className="brand-badge">AI AGENT</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span className="badge badge-glow">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00F0B5', display: 'inline-block' }}></span>
              Gemini 2.5 Flash
            </span>
            <Link href="/chat/" className="btn-primary">
              Launch Agent Studio →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '80px 0 60px', textAlign: 'center', position: 'relative' }}>
        <div className="container">
          <div style={{ display: 'inline-flex', gap: '8px', marginBottom: '20px' }}>
            <span className="badge" style={{ borderColor: 'var(--accent-saffron)', color: 'var(--accent-saffron)' }}>
              🏆 All Things Agentic Hackathon 2026
            </span>
            <span className="badge">
              Track: The Collaborative Partner
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 62px)', lineHeight: 1.15, marginBottom: '20px', maxWidth: '960px', margin: '0 auto 20px' }}>
            India&apos;s First <span className="gradient-text">Self-Learning</span> AI Teaching Partner
          </h1>

          <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: 'var(--text-secondary)', maxWidth: '780px', margin: '0 auto 36px' }}>
            30 Specialized AI Engines × 33 Subjects × 12 Classes × All Indian Boards. Aligned to <strong>NEP 2020</strong> & <strong>NCF 2023</strong>. Powered by Google Gemini 2.5 & Google ADK.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <Link href="/chat/" className="btn-primary" style={{ padding: '14px 32px', fontSize: '16px' }}>
              🚀 Start Generating Lesson Materials
            </Link>
            <a href="#engines" className="btn-ghost" style={{ padding: '14px 24px', fontSize: '15px' }}>
              Explore 30 Engines ↓
            </a>
          </div>

          {/* Stats Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', maxWidth: '880px', margin: '0 auto' }}>
            {[
              { num: '30', label: 'AI Engines' },
              { num: '33+', label: 'Subjects' },
              { num: '1-12', label: 'School Classes' },
              { num: '22', label: 'Scheduled Languages' },
              { num: '100%', label: 'NEP 2020 Aligned' },
            ].map((st, i) => (
              <div key={i} className="card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--accent-teal)', fontFamily: 'var(--font-display)' }}>
                  {st.num}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30 AI Engines Grid Section */}
      <section id="engines" style={{ padding: '60px 0 80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-glow" style={{ marginBottom: '12px' }}>Comprehensive Co-Pilot Suite</span>
            <h2 style={{ fontSize: '36px', marginBottom: '12px' }}>30 Specialized AI Engines</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Every engine is configured with deep domain prompts, Bloom&apos;s Taxonomy, and inclusive Indian education standards.
            </p>
          </div>

          {categories.map(cat => (
            <div key={cat} style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>{cat}</h3>
                <span className="badge" style={{ fontSize: '11px' }}>
                  {engines.filter(e => e.category === cat).length} Engines
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                {engines
                  .filter(e => e.category === cat)
                  .map(eng => (
                    <Link
                      href={`/chat/`}
                      key={eng.key}
                      className="card"
                      style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '24px' }}>{eng.icon}</span>
                        <h4 style={{ fontSize: '16px', color: 'var(--text-primary)' }}>{eng.name}</h4>
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                        {eng.description}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--accent-teal)', fontWeight: 600 }}>
                          Launch Engine →
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Self-Learning Architecture Feature Section */}
      <section style={{ padding: '60px 0 80px', background: 'rgba(255, 255, 255, 0.01)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge" style={{ borderColor: 'var(--accent-teal)', color: 'var(--accent-teal)', marginBottom: '12px' }}>
              Continuous Improvement
            </span>
            <h2 style={{ fontSize: '36px', marginBottom: '12px' }}>How NESA Trains & Improves Itself</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto' }}>
              Unlike static prompt generators, NESA learns from teacher feedback, corrections, and usage patterns.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <div className="card">
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🧠</div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Reflexion Memory Engine</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                When a teacher corrects content (e.g. &quot;Use simpler formulas for Class 8&quot;), the agent derives a correction rule and stores it in Firestore to prevent repeating the mistake.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>📊</div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Implicit Feedback Harvester</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                Tracks copy events, export frequency, generation speed, and ratings to dynamically reinforce high-performing pedagogical patterns across school boards.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🇮🇳</div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Panchpadi & UDL Alignment</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                Embedded five-step Indian pedagogical cycle (Adhiti → Bodh → Abhyas → Prayog → Prasar) with modern terminology for Emerging Learners and Divyangjan students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 0', borderTop: '1px solid var(--border-subtle)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
        <div className="container">
          <p style={{ marginBottom: '8px' }}>
            🏫 <strong>NESA EDU AI Agent</strong> · Built for the <strong>All Things Agentic Hackathon 2026</strong>
          </p>
          <p>
            Powered by Google Gemini 2.5 Flash · Google ADK · Cloud Run · Cloud Firestore · Firebase
          </p>
        </div>
      </footer>
    </>
  );
}
