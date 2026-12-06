import { useState } from 'react'
import Icon from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { quizQuestions } from '../data/quiz'

const letters = ['A', 'B', 'C', 'D']

function getResultMessage(percent) {
  if (percent >= 90) {
    return {
      icon: '🏆',
      title: 'Efsane seviyesi!',
      text: 'Futbol senin için bir yaşam biçimi. Kuralları, tarihi ve taktikleri adın gibi biliyorsun.',
    }
  }
  if (percent >= 70) {
    return {
      icon: '⚽',
      title: 'Çok iyi bir futbol zekâsı!',
      text: 'Sahadaki bilgin sağlam. Birkaç ayrıntıyı netleştirirsen tam puana çok yakınsın.',
    }
  }
  if (percent >= 50) {
    return {
      icon: '🎯',
      title: 'Fena değil!',
      text: 'Temel bilgiler yerinde. Kurallar ve sözlük bölümleriyle bilgini bir üst seviyeye taşıyabilirsin.',
    }
  }
  return {
    icon: '📚',
    title: 'Öğrenme yolculuğu başladı!',
    text: 'Futbolun derinliklerine inmek için harika bir başlangıç. Kurallar bölümünden başlamanı öneririz.',
  }
}

export default function Quiz({ onNavigate }) {
  const [stage, setStage] = useState('intro')
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState(null)
  const [answers, setAnswers] = useState([])
  const [showReview, setShowReview] = useState(false)

  const total = quizQuestions.length
  const question = quizQuestions[current]
  const answered = picked !== null
  const correctCount = answers.filter((answer) => answer.correct).length
  const percent = Math.round((correctCount / total) * 100)
  const result = getResultMessage(percent)

  const start = () => {
    setStage('playing')
    setCurrent(0)
    setPicked(null)
    setAnswers([])
    setShowReview(false)
  }

  const pick = (index) => {
    if (answered) return
    setPicked(index)
    setAnswers((previous) => [
      ...previous,
      { selected: index, correct: index === question.answer },
    ])
  }

  const next = () => {
    if (current + 1 >= total) {
      setStage('result')
      return
    }
    setCurrent((value) => value + 1)
    setPicked(null)
  }

  return (
    <div className="page quiz-page">
      <SectionHeader
        eyebrow="Bilgi yarışı"
        title="Futbol quiz"
        description="Kurallar, tarih, ligler ve efsanelerden oluşan 14 soruda bilgini sına. Her sorunun ardından doğru cevabın açıklamasını göreceksin."
      >
        <span className="header-badge">🎯 {total} soru · 5 dakika</span>
      </SectionHeader>

      {stage === 'intro' && (
        <div className="quiz-intro">
          <div className="quiz-intro-visual">
            <span className="quiz-ball">⚽</span>
            <span className="quiz-ring quiz-ring-a" />
            <span className="quiz-ring quiz-ring-b" />
            <div className="quiz-intro-badges">
              <span>🚩 Kurallar</span>
              <span>🏆 Tarih</span>
              <span>🌍 Ligler</span>
              <span>👑 Efsaneler</span>
            </div>
          </div>
          <div className="quiz-intro-copy">
            <span className="eyebrow">Hazır mısın?</span>
            <h2>Futbol bilgini sahaya sür.</h2>
            <p>
              Her soru dört seçenekli. Cevabını seçtiğinde doğru cevabı ve kısa açıklamasını
              anında görürsün. Sonunda seviyeni öğren, istersen yanlışlarını incele.
            </p>
            <ul className="quiz-intro-list">
              <li>
                <Icon name="check" size={15} /> {total} çoktan seçmeli soru
              </li>
              <li>
                <Icon name="check" size={15} /> Anında geri bildirim ve açıklama
              </li>
              <li>
                <Icon name="check" size={15} /> Sonuç ekranında cevap incelemesi
              </li>
            </ul>
            <button className="btn btn-primary" onClick={start}>
              Quiz’e başla
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      )}

      {stage === 'playing' && (
        <div className="quiz-play">
          <div className="quiz-progress">
            <div className="quiz-progress-top">
              <span>
                Soru <strong>{current + 1}</strong> / {total}
              </span>
              <span className="quiz-score">
                <Icon name="target" size={15} /> {correctCount} doğru
              </span>
            </div>
            <div className="progress-track">
              <span style={{ width: `${((current + 1) / total) * 100}%` }} />
            </div>
          </div>

          <div className="question-card">
            <span className="question-count">SORU {String(current + 1).padStart(2, '0')}</span>
            <h2>{question.question}</h2>

            <div className="option-list">
              {question.options.map((option, index) => {
                let stateClass = ''
                if (answered) {
                  if (index === question.answer) stateClass = 'is-correct'
                  else if (index === picked) stateClass = 'is-wrong'
                  else stateClass = 'is-dimmed'
                }
                return (
                  <button
                    key={option}
                    className={`option ${stateClass}`}
                    onClick={() => pick(index)}
                    disabled={answered}
                  >
                    <span className="option-letter">{letters[index]}</span>
                    <span className="option-text">{option}</span>
                    {answered && index === question.answer && (
                      <span className="option-state">
                        <Icon name="check" size={16} />
                      </span>
                    )}
                    {answered && index === picked && index !== question.answer && (
                      <span className="option-state">
                        <Icon name="close" size={16} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {answered && (
              <div className={`feedback ${picked === question.answer ? 'is-correct' : 'is-wrong'}`}>
                <span className="feedback-icon">
                  {picked === question.answer ? '✅' : '❌'}
                </span>
                <div>
                  <strong>
                    {picked === question.answer
                      ? 'Doğru cevap!'
                      : `Doğru cevap: ${question.options[question.answer]}`}
                  </strong>
                  <p>{question.explanation}</p>
                </div>
              </div>
            )}

            <div className="question-actions">
              <span className="question-hint">
                {answered ? 'Açıklamayı okudun mu?' : 'Bir seçenek seç'}
              </span>
              <button
                className="btn btn-primary"
                onClick={next}
                disabled={!answered}
              >
                {current + 1 === total ? 'Sonucu gör' : 'Sonraki soru'}
                <Icon name="arrowRight" size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === 'result' && (
        <div className="quiz-result">
          <div className="result-card">
            <div
              className="score-ring"
              style={{ '--score': `${percent}%` }}
            >
              <div className="score-ring-inner">
                <strong>{correctCount}</strong>
                <span>/ {total}</span>
              </div>
            </div>
            <span className="result-icon">{result.icon}</span>
            <h2>{result.title}</h2>
            <p>{result.text}</p>
            <div className="result-stats">
              <div>
                <strong>{correctCount}</strong>
                <span>Doğru</span>
              </div>
              <div>
                <strong>{total - correctCount}</strong>
                <span>Yanlış</span>
              </div>
              <div>
                <strong>%{percent}</strong>
                <span>Başarı</span>
              </div>
            </div>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={start}>
                <Icon name="quiz" size={17} />
                Yeniden dene
              </button>
              <button className="btn btn-ghost" onClick={() => onNavigate('rules')}>
                Kuralları tekrar et
              </button>
            </div>
          </div>

          <div className="review">
            <button className="review-toggle" onClick={() => setShowReview((value) => !value)}>
              <span>
                <Icon name="book" size={18} /> Cevapları incele
              </span>
              <Icon name="chevronDown" size={18} className={showReview ? 'rotate' : ''} />
            </button>
            {showReview && (
              <div className="review-list">
                {quizQuestions.map((item, index) => {
                  const answer = answers[index]
                  const correct = answer?.correct
                  return (
                    <div key={item.question} className={`review-item ${correct ? 'is-correct' : 'is-wrong'}`}>
                      <span className="review-mark">{correct ? '✓' : '✕'}</span>
                      <div>
                        <strong>{item.question}</strong>
                        <span>
                          Doğru cevap: {item.options[item.answer]}
                          {!correct && answer && ` · Senin cevabın: ${item.options[answer.selected]}`}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
