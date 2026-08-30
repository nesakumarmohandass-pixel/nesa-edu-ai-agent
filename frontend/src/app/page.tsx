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
  { key: 'image', name: 'Visual Diagram & Photo', icon: '🎨', category: 'Create & Engage', description: 'Live AI image generation, SVG vector diagrams, and Google Imagen 3 visual prompts.' },
  { key: 'infographic', name: 'Infographic Studio', icon: '📊', category: 'Create & Engage', description: 'Visual data summaries, comparison charts, and timelines in Indian visual styles.' },
  { key: 'sim3d', name: '3D Simulation', icon: '🧊', category: 'Create & Engage', description: 'Three.js interactive 3D educational models with orbit controls and annotations.' },
  { key: 'video', name: 'Video Storyboard', icon: '🎬', category: 'Create & Engage', description: '60-sec video scripts and storyboards formatted for Google Veo and AI video pipelines.' },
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
      <nav className="master-header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="brand-section">
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="brand-icon-box">🏫</div>
            <div>
              <div className="brand-name">NESA EDU</div>
              <div className="brand-tag">AI AGENT</div>
            </div>
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div className="hackathon-pill">
            <span>⚡</span>
            <span>Google Gemini 3.5 Flash · ADK</span>
          </div>

          <Link href="/chat/" className="action-btn-sm" style={{ background: 'var(--primary-teal)', color: '#FFFFFF', padding: '8px 18px', fontSize: '13px', fontWeight: 'bold' }}>
            Launch Studio →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '70px 20px 50px', textAlign: 'center', maxWidth: '1050px', margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="hackathon-pill" style={{ background: 'rgba(234, 88, 12, 0.1)', color: 'var(--accent-saffron)', borderColor: 'rgba(234, 88, 12, 0.3)' }}>
            🏆 All Things Agentic Hackathon 2026
          </span>
          <span className="hackathon-pill">
            Track: The Collaborative Partner
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(32px, 5vw, 54px)', lineHeight: 1.15, fontWeight: 800, marginBottom: '20px', color: 'var(--text-heading)', fontFamily: 'var(--font-display)' }}>
          India&apos;s First <span style={{ color: 'var(--accent-saffron)' }}>Self-Learning</span> AI Teaching Partner
        </h1>

        <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: 'var(--text-secondary)', maxWidth: '780px', margin: '0 auto 36px', lineHeight: 1.6 }}>
          30 Specialized AI Engines × 33 Subjects × 12 Classes × All Indian Boards. Aligned to <strong>NEP 2020</strong> & <strong>NCF 2023</strong>. Powered by <strong>Google Gemini 3.5 Flash & Google ADK</strong>.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '44px' }}>
          <Link href="/chat/" className="action-btn-sm" style={{ background: 'var(--primary-teal)', color: '#FFFFFF', padding: '14px 28px', fontSize: '15px', fontWeight: 'bold', borderRadius: '12px' }}>
            🚀 Start Teaching with AI Co-Pilot
          </Link>
          <a href="#engines" className="action-btn-sm" style={{ padding: '14px 22px', fontSize: '15px', borderRadius: '12px' }}>
            Explore All 30 Engines ↓
          </a>
        </div>

        {/* Stats Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', maxWidth: '840px', margin: '0 auto' }}>
          {[
            { num: '30', label: 'AI Engines' },
            { num: '33+', label: 'Subjects' },
            { num: '1-12', label: 'School Grades' },
            { num: '22', label: 'Indian Languages' },
            { num: '100%', label: 'NEP 2020 Aligned' },
          ].map((st, i) => (
            <div key={i} className="starter-action-card" style={{ textAlign: 'center', padding: '16px 12px' }}>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary-teal)', fontFamily: 'var(--font-display)' }}>
                {st.num}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 600 }}>
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 30 AI Engines Grid Section */}
      <section id="engines" style={{ padding: '60px 20px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: 'var(--primary-teal)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
            Comprehensive Co-Pilot Suite
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-heading)', marginBottom: '10px', fontFamily: 'var(--font-display)' }}>
            30 Specialized AI Engines
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto', fontSize: '14.5px' }}>
            Every engine is configured with deep domain prompts, Bloom&apos;s Taxonomy, and inclusive Indian education standards.
          </p>
        </div>

        {categories.map(cat => (
          <div key={cat} style={{ marginBottom: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)' }}>{cat}</h3>
              <span className="hackathon-pill" style={{ fontSize: '11px', padding: '2px 8px' }}>
                {engines.filter(e => e.category === cat).length} Tools
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
              {engines
                .filter(e => e.category === cat)
                .map(eng => (
                  <Link
                    href={`/chat/`}
                    key={eng.key}
                    className="starter-action-card"
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '22px' }}>{eng.icon}</span>
                      <h4 style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--text-main)' }}>{eng.name}</h4>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.45, flex: 1 }}>
                      {eng.description}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                      <span style={{ fontSize: '11.5px', color: 'var(--primary-teal)', fontWeight: 700 }}>
                        Launch Engine →
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* Self-Learning Architecture Feature Section */}
      <section style={{ padding: '60px 20px 80px', background: 'var(--bg-subtle)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <div style={{ display: 'inline-block', fontSize: '12px', fontWeight: 800, color: 'var(--accent-saffron)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
              Continuous Autonomous Improvement
            </div>
            <h2 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-heading)', marginBottom: '10px', fontFamily: 'var(--font-display)' }}>
              How NESA Learns & Adapts
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto', fontSize: '14.5px' }}>
              Unlike static prompt bots, NESA learns from teacher feedback, corrections, and classroom patterns.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div className="hero-glass-card" style={{ marginBottom: 0, padding: '24px' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🧠</div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px', color: 'var(--text-main)' }}>Reflexion Memory Engine</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                When a teacher corrects content (e.g. &quot;Use simpler formulas for Class 8&quot;), the agent derives a correction rule and stores it in Firestore to prevent repeating the mistake.
              </p>
            </div>

            <div className="hero-glass-card" style={{ marginBottom: 0, padding: '24px' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📊</div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px', color: 'var(--text-main)' }}>Implicit Feedback Harvester</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Tracks copy events, export frequency, generation speed, and ratings to dynamically reinforce high-performing pedagogical patterns across school boards.
              </p>
            </div>

            <div className="hero-glass-card" style={{ marginBottom: 0, padding: '24px' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🇮🇳</div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px', color: 'var(--text-main)' }}>Panchpadi & UDL Alignment</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Embedded five-step Indian pedagogical cycle (Adhiti → Bodh → Abhyas → Prayog → Prasar) with modern terminology for Emerging Learners and Divyangjan students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '36px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ marginBottom: '8px', fontWeight: 700, color: 'var(--text-main)' }}>
            🏫 NESA EDU AI Agent · Built for the All Things Agentic Hackathon 2026
          </p>
          <p>
            Powered by <strong>Google Gemini 3.5 Flash</strong> · Google ADK · Google Cloud Run · Cloud Firestore
          </p>
        </div>
      </footer>
    </>
  );
}
