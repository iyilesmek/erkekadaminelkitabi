import { useMemo, useState } from 'react'
import Icon from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { offsideExplainer, ruleCategories, rules } from '../data/rules'

function OffsideDiagram() {
  const [scenario, setScenario] = useState('offside')
  const isOffside = scenario === 'offside'
  const attackerX = isOffside ? 572 : 466

  return (
    <div className="offside-visual">
      <div className="offside-toolbar">
        <div>
          <strong>Ofsayt simülasyonu</strong>
          <span>Pas atıldığı anı incele</span>
        </div>
        <div className="segmented">
          <button
            className={isOffside ? 'is-active danger' : ''}
            onClick={() => setScenario('offside')}
          >
            Ofsayt
          </button>
          <button
            className={!isOffside ? 'is-active safe' : ''}
            onClick={() => setScenario('onside')}
          >
            Temiz
          </button>
        </div>
      </div>

      <div className="offside-pitch">
        <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <marker
              id="pass-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" fill="rgba(255,255,255,0.55)" />
            </marker>
          </defs>

          <rect x="0" y="0" width="700" height="420" rx="18" fill="#0a2416" />
          <g fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="2">
            <rect x="20" y="20" width="660" height="380" />
            <line x1="350" y1="20" x2="350" y2="400" />
            <circle cx="350" cy="210" r="60" />
            <circle cx="350" cy="210" r="3" fill="rgba(255,255,255,0.35)" />
            <rect x="520" y="93" width="160" height="234" />
            <rect x="627" y="155" width="53" height="110" />
            <rect x="20" y="93" width="160" height="234" />
            <rect x="20" y="155" width="53" height="110" />
            <path d="M543 133 A 88 88 0 0 0 543 287" />
            <path d="M157 133 A 88 88 0 0 1 157 287" />
            <rect x="680" y="165" width="12" height="90" />
            <rect x="8" y="165" width="12" height="90" />
          </g>

          <line
            x1="520"
            y1="44"
            x2="520"
            y2="380"
            stroke="#fbbf24"
            strokeWidth="2.5"
            strokeDasharray="8 8"
          />
          <text x="520" y="35" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">
            Ofsayt çizgisi
          </text>

          <line
            x1="238"
            y1="210"
            x2={attackerX - 26}
            y2="210"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="2"
            strokeDasharray="5 6"
            markerEnd="url(#pass-arrow)"
          />
          <circle cx="226" cy="210" r="8" fill="#f8fafc" />
          <text x="226" y="238" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="12">
            Pas
          </text>

          <g>
            <circle cx="650" cy="210" r="20" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
            <text x="650" y="215" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
              GK
            </text>
            <text x="650" y="252" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11">
              Kaleci
            </text>
          </g>

          <g>
            <circle cx="520" cy="145" r="20" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
            <text x="520" y="150" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
              4
            </text>
            <text x="520" y="115" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11">
              Sondan ikinci
            </text>
          </g>

          <g>
            <circle cx="430" cy="285" r="20" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
            <text x="430" y="290" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
              5
            </text>
            <text x="430" y="323" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11">
              Savunmacı
            </text>
          </g>

          <g>
            <circle cx="360" cy="320" r="17" fill="#0f766e" stroke="#5eead4" strokeWidth="2" opacity="0.9" />
            <text x="360" y="325" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
              9
            </text>
          </g>

          <g>
            <circle
              cx={attackerX}
              cy="210"
              r={isOffside ? 24 : 20}
              fill={isOffside ? '#e11d48' : '#16a34a'}
              stroke={isOffside ? '#fda4af' : '#86efac'}
              strokeWidth="2.5"
            />
            <text x={attackerX} y="215" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
              7
            </text>
            <text
              x={attackerX}
              y="180"
              textAnchor="middle"
              fill={isOffside ? '#fda4af' : '#86efac'}
              fontSize="12"
              fontWeight="700"
            >
              {isOffside ? 'Ofsayt' : 'Temiz'}
            </text>
          </g>
        </svg>
      </div>

      <div className={`offside-verdict ${isOffside ? 'is-offside' : 'is-clean'}`}>
        <span className="offside-verdict-icon">{isOffside ? '🚩' : '✅'}</span>
        <div>
          <strong>{isOffside ? 'Ofsayt pozisyonu var' : 'Ofsayt yok, oyun devam eder'}</strong>
          <p>
            {isOffside
              ? 'Pas atıldığı anda 7 numara, sondan ikinci savunmacının (4 numara) ilerisinde. Oyuna müdahale ederse ofsayt verilir.'
              : '7 numara, ofsayt çizgisinin gerisinde. Pas atıldığı anda pozisyon temiz; oyuncu topu alıp devam edebilir.'}
          </p>
        </div>
      </div>

      <div className="offside-legend">
        <span><i className="dot-red" /> Hücum</span>
        <span><i className="dot-blue" /> Savunma</span>
        <span><i className="dot-amber" /> Ofsayt çizgisi</span>
      </div>
    </div>
  )
}

export default function Rules() {
  const [category, setCategory] = useState('all')
  const [openId, setOpenId] = useState('ofsayt')

  const filtered = useMemo(
    () => (category === 'all' ? rules : rules.filter((rule) => rule.category === category)),
    [category],
  )

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Oyunun kitabı"
        title="Futbol kuralları"
        description="Sahadan VAR’a, ofsayttan penaltıya kadar oyunun tüm kurallarını sade ve anlaşılır biçimde öğren. Kartlara dokunarak ayrıntıları aç."
      >
        <span className="header-badge">
          <Icon name="whistle" size={16} /> IFAB · 17 kural
        </span>
      </SectionHeader>

      <div className="filter-row" role="tablist" aria-label="Kural kategorileri">
        <button
          className={`filter-chip ${category === 'all' ? 'is-active' : ''}`}
          onClick={() => setCategory('all')}
          role="tab"
          aria-selected={category === 'all'}
        >
          Tümü <span>{rules.length}</span>
        </button>
        {ruleCategories.map((item) => {
          const count = rules.filter((rule) => rule.category === item.id).length
          return (
            <button
              key={item.id}
              className={`filter-chip ${category === item.id ? 'is-active' : ''}`}
              onClick={() => setCategory(item.id)}
              role="tab"
              aria-selected={category === item.id}
            >
              <span aria-hidden="true">{item.icon}</span> {item.label} <span>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="rule-list">
        {filtered.map((rule) => {
          const open = openId === rule.id
          return (
            <article key={rule.id} className={`rule-card ${open ? 'is-open' : ''}`}>
              <button
                className="rule-head"
                onClick={() => setOpenId(open ? null : rule.id)}
                aria-expanded={open}
              >
                <span className="rule-icon">{rule.icon}</span>
                <span className="rule-title">
                  <strong>{rule.title}</strong>
                  <small>{rule.summary}</small>
                </span>
                <span className="rule-chevron">
                  <Icon name="chevronDown" size={20} />
                </span>
              </button>

              {open && (
                <div className="rule-body">
                  <ul className="rule-points">
                    {rule.points.map((point) => (
                      <li key={point}>
                        <span className="point-mark">
                          <Icon name="check" size={13} />
                        </span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>

                  {rule.visual === 'offside' && (
                    <>
                      <OffsideDiagram />
                      <div className="offside-steps">
                        {offsideExplainer.steps.map((step) => (
                          <div key={step.title} className="offside-step">
                            <strong>{step.title}</strong>
                            <p>{step.text}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {rule.note && (
                    <div className="rule-note">
                      <span className="rule-note-label">
                        <Icon name="spark" size={15} /> Not
                      </span>
                      <p>{rule.note}</p>
                    </div>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>

      <div className="info-banner">
        <span className="info-banner-icon">📌</span>
        <div>
          <strong>Kurallar yorum gerektirir</strong>
          <p>
            Futbol kuralları IFAB tarafından belirlenir, ancak her pozisyon kendi bağlamında
            değerlendirilir. Hakemin takdiri, özellikle faul ve kart kararlarında belirleyici
            rol oynar.
          </p>
        </div>
      </div>
    </div>
  )
}
