import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { quizCategories, quizQuestions } from '../data/quiz'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function Quiz() {
  const [started, setStarted] = useState(false)
  const [config, setConfig] = useState({ count: '12', category: 'Tümü' })
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const [bestPercent, setBestPercent] = useState(0)

  useEffect(() => {
    const stored = Number(localStorage.getItem('otoakademi-quiz-best-percent') || 0)
    setBestPercent(Number.isFinite(stored) ? stored : 0)
  }, [])

  const available = useMemo(() => {
    return config.category === 'Tümü'
      ? quizQuestions
      : quizQuestions.filter((question) => question.category === config.category)
  }, [config.category])

  const score = answers.filter((answer) => answer.correct).length
  const percent = questions.length ? Math.round((score / questions.length) * 100) : 0
  const current = questions[index]

  useEffect(() => {
    if (!finished || !questions.length) return
    if (percent > bestPercent) {
      localStorage.setItem('otoakademi-quiz-best-percent', String(percent))
      setBestPercent(percent)
    }
  }, [finished, bestPercent, percent, questions.length])

  const start = () => {
    const count = config.count === 'all' ? available.length : Math.min(Number(config.count), available.length)
    const picked = shuffle(available).slice(0, count)
    setQuestions(picked)
    setIndex(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
    setStarted(true)
  }

  const answer = (optionIndex) => {
    if (selected !== null) return
    setSelected(optionIndex)
    setAnswers((current) => [
      ...current,
      {
        question: currentQuestion,
        selected: optionIndex,
        correct: optionIndex === currentQuestion.answer,
      },
    ])
  }

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true)
    } else {
      setIndex((value) => value + 1)
      setSelected(null)
    }
  }

  const currentQuestion = questions[index]

  if (!started) {
    return (
      <div>
        <PageHeader
          eyebrow="Kaynak · Bilgi testi"
          title="Öğrendiklerini test et."
          intro="32 soruluk havuzdan istediğin kadar soru seç. Her cevaptan sonra açıklamayı gör, yanlışını hemen öğren. En iyi skorun bu cihazda saklanır."
          icon="Brain"
          accent="#e879f9"
          meta={['32 soru', 'Anında açıklama', 'En iyi skor kaydı']}
        />

        <div className="quiz-start-layout">
          <div className="quiz-start-card">
            <div className="quiz-start-head">
              <span className="quiz-orb"><Icon name="Brain" size={34} /></span>
              <div>
                <span className="section-kicker">Test ayarları</span>
                <h2>Kaç soruyla başlayalım?</h2>
              </div>
            </div>

            <div className="quiz-config">
              <div>
                <span>Soru sayısı</span>
                <div className="choice-row">
                  {[['10', '10 soru'], ['12', '12 soru'], ['20', '20 soru'], ['all', 'Tümü']].map(([value, label]) => (
                    <button key={value} className={`choice ${config.count === value ? 'is-active' : ''}`} onClick={() => setConfig((c) => ({ ...c, count: value }))}>{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <span>Kategori</span>
                <div className="choice-row wrap">
                  {quizCategories.map((category) => (
                    <button key={category} className={`choice ${config.category === category ? 'is-active' : ''}`} onClick={() => setConfig((c) => ({ ...c, category }))}>{category}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="quiz-start-foot">
              <span><Icon name="Layers" size={16} /> {available.length} soru mevcut</span>
              <button className="button button-primary" onClick={start}>
                Teste başla <Icon name="ArrowRight" size={18} />
              </button>
            </div>
          </div>

          <aside className="quiz-best-card">
            <span className="quiz-best-label">En iyi skorun</span>
            <strong>{bestPercent}<small>%</small></strong>
            <p>En yüksek doğruluk oranın. Her testte kendini geliştirmeye çalış.</p>
            <div className="quiz-best-stats">
              <div><span>Toplam soru</span><strong>{quizQuestions.length}</strong></div>
              <div><span>Kategori</span><strong>{quizCategories.length - 1}</strong></div>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  if (finished) {
    const wrongAnswers = answers.filter((answer) => !answer.correct)
    const message = percent >= 90 ? 'Ustalaştın!' : percent >= 70 ? 'İyi iş!' : percent >= 50 ? 'Temel var.' : 'Tekrar gerekiyor.'
    return (
      <div>
        <div className="quiz-result">
          <span className="quiz-result-orb"><Icon name={percent >= 70 ? 'Trophy' : 'Brain'} size={40} /></span>
          <span className="section-kicker">Test tamamlandı</span>
          <h1>{message}</h1>
          <p>{questions.length} soruda {score} doğru cevap. {percent >= 70 ? 'Harika gidiyorsun, bir tur daha atabilirsin.' : 'Yanlışlarını incele, ilgili modüllere dön ve tekrar dene.'}</p>
          <div className="quiz-score-ring">
            <strong>{percent}%</strong>
            <span>{score} / {questions.length}</span>
          </div>
          <div className="hero-actions">
            <button className="button button-primary" onClick={start}><Icon name="RotateCcw" size={18} /> Aynı ayarla tekrar</button>
            <button className="button button-ghost" onClick={() => { setStarted(false); setFinished(false) }}>Ayarları değiştir</button>
          </div>
        </div>

        {wrongAnswers.length > 0 && (
          <section className="content-section">
            <div className="section-title-row">
              <div>
                <span className="section-kicker">Tekrar</span>
                <h2>Yanlış yaptığın sorular</h2>
              </div>
              <span className="section-rule" />
            </div>
            <div className="quiz-review">
              {wrongAnswers.map((answer) => (
                <article className="review-card" key={answer.question.id}>
                  <span className="review-category">{answer.question.category}</span>
                  <h3>{answer.question.question}</h3>
                  <p className="review-wrong"><Icon name="CircleX" size={16} /> Senin cevabın: {answer.question.options[answer.selected]}</p>
                  <p className="review-correct"><Icon name="CircleCheck" size={16} /> Doğru cevap: {answer.question.options[answer.question.answer]}</p>
                  <p className="review-explanation">{answer.question.explanation}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="quiz-result-links">
          <Link to="/ogren" className="text-link"><Icon name="ArrowLeft" size={15} /> Modüllere dön</Link>
          <Link to="/sozluk" className="text-link">Sözlüğe bak <Icon name="ArrowRight" size={15} /></Link>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-playing">
      <div className="quiz-topline">
        <button className="text-button" onClick={() => { setStarted(false); setFinished(false) }}>
          <Icon name="ArrowLeft" size={15} /> Testten çık
        </button>
        <span>Soru {index + 1} / {questions.length}</span>
        <span className="quiz-live-score"><Icon name="CircleCheck" size={15} /> {score} doğru</span>
      </div>
      <div className="progress-track quiz-track"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>

      <div className="quiz-card">
        <div className="quiz-card-head">
          <span className="quiz-category">{current.category}</span>
          <span className="quiz-points">{current.id % 5 === 0 ? 'Zor' : 'Orta'}</span>
        </div>
        <h2>{current.question}</h2>
        <div className="quiz-options">
          {current.options.map((option, optionIndex) => {
            let state = ''
            if (selected !== null) {
              if (optionIndex === current.answer) state = 'is-correct'
              else if (optionIndex === selected) state = 'is-wrong'
            }
            return (
              <button key={option} className={`quiz-option ${state} ${optionIndex === selected ? 'is-selected' : ''}`} onClick={() => answer(optionIndex)} disabled={selected !== null}>
                <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                <span>{option}</span>
                {state === 'is-correct' && <Icon name="CircleCheck" size={19} />}
                {state === 'is-wrong' && <Icon name="CircleX" size={19} />}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div className={`quiz-feedback ${selected === current.answer ? 'is-correct' : 'is-wrong'}`}>
            <span>{selected === current.answer ? <Icon name="CircleCheck" size={20} /> : <Icon name="CircleX" size={20} />}</span>
            <div>
              <strong>{selected === current.answer ? 'Doğru!' : 'Yanlış.'}</strong>
              <p>{current.explanation}</p>
            </div>
          </div>
        )}

        <div className="quiz-card-foot">
          <span>{selected === null ? 'Bir cevap seç.' : 'Açıklamayı oku, sonra devam et.'}</span>
          <button className="button button-primary" onClick={next} disabled={selected === null}>
            {index + 1 >= questions.length ? 'Sonucu gör' : 'Sıradaki soru'} <Icon name="ArrowRight" size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}
