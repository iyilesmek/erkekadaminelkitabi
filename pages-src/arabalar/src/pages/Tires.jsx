import { useMemo, useState } from 'react'
import { lessonHeroes } from '../data/lessonImages'
import { Icon } from '../components/Icon'
import { LessonFigure } from '../components/LessonPhoto'
import { ModuleFooter, PageHeader } from '../components/PageHeader'
import { useChecklist } from '../context/ProgressContext'

function tireMath(size) {
  const width = Number(size.width) || 0
  const profile = Number(size.profile) || 0
  const rim = Number(size.rim) || 0
  const sidewall = (width * profile) / 100
  const diameter = rim * 25.4 + sidewall * 2
  const circumference = (Math.PI * diameter) / 1000
  const revs = circumference > 0 ? 1000 / circumference : 0
  return { width, profile, rim, sidewall, diameter, circumference, revs }
}

const maintenanceRows = [
  ['Motor yağı ve filtre', 'Motor ömrü ve yağlama', '10.000-15.000 km veya yılda bir'],
  ['Hava filtresi', 'Motorun temiz hava alması', '15.000-30.000 km'],
  ['Fren hidroliği', 'Fren pedalının güvenilirliği', '2 yılda bir'],
  ['Soğutma sıvısı', 'Motor sıcaklığı ve korozyon', '2-5 yıl / üretici planı'],
  ['Lastik rotasyonu', 'Eşit aşınma ve yol tutuş', '8.000-10.000 km'],
  ['Triger kayışı', 'Motor zamanlaması', '60.000-120.000 km'],
  ['Akü', 'Marş ve elektronik sistemler', '3-5 yıl, test ile'],
]

function TireDiagram({ math, accent = '#38bdf8' }) {
  return (
    <svg viewBox="0 0 360 260" className="tire-diagram" role="img" aria-label="Lastik kesit şeması">
      <defs>
        <linearGradient id="tire-body-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26313f" />
          <stop offset="100%" stopColor="#0c1118" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="130" rx="120" ry="96" fill="url(#tire-body-grad)" stroke="#4a5a6e" strokeWidth="2" />
      <ellipse cx="180" cy="130" rx="68" ry="54" fill="#111821" stroke="#74869c" strokeWidth="3" />
      <ellipse cx="180" cy="130" rx="36" ry="28" fill="#26313f" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="180" cy="130" r="7" fill={accent} />
      <path d="M60 130 L300 130" stroke="#fff" strokeOpacity="0.16" strokeDasharray="4 6" />
      <path d="M180 34 L180 226" stroke="#fff" strokeOpacity="0.16" strokeDasharray="4 6" />
      <path d="M116 104 L244 104" stroke={accent} strokeWidth="2" />
      <path d="M116 98 L116 110 M244 98 L244 110" stroke={accent} strokeWidth="2" />
      <text x="180" y="94" fill={accent} fontSize="12" textAnchor="middle">{math.width} mm taban</text>
      <path d="M306 84 L306 176" stroke="#fbbf24" strokeWidth="2" />
      <path d="M300 84 L312 84 M300 176 L312 176" stroke="#fbbf24" strokeWidth="2" />
      <text x="318" y="134" fill="#fbbf24" fontSize="11" transform="rotate(90 318 134)">yanak</text>
      <text x="180" y="248" fill="#94a3b8" fontSize="11" textAnchor="middle">R{math.rim} jant · {math.diameter.toFixed(0)} mm dış çap</text>
    </svg>
  )
}

export function Tires() {
  const [size, setSize] = useState({ width: '205', profile: '55', rim: '16' })
  const [compareSize, setCompareSize] = useState({ width: '225', profile: '45', rim: '17' })
  const [tread, setTread] = useState(4.5)
  const { checked, toggle, clear } = useChecklist('lastik-bakim')

  const math = useMemo(() => tireMath(size), [size])
  const compareMath = useMemo(() => tireMath(compareSize), [compareSize])
  const diameterDiff = compareMath.diameter - math.diameter
  const speedError = math.diameter > 0 ? (diameterDiff / math.diameter) * 100 : 0
  const speedAt100 = 100 + (100 * speedError) / 100

  const treadState = tread < 1.6 ? 'danger' : tread < 3 ? 'warning' : 'good'

  return (
    <div>
      <PageHeader
        eyebrow="Bakım · Lastik ve sıvılar"
        title="Yola temas eden tek parçayı tanı."
        intro="Lastik, aracın yol tutuşunu ve güvenliğini belirleyen tek temas noktasıdır. Ölçüyü oku, basıncı kontrol et, diş derinliğini takip et. Altındaki hesaplayıcıyla lastik ölçülerini karşılaştır."
        icon="CircleDot"
        accent="#38bdf8"
        photo={lessonHeroes['lastik-bakim']}
        photoAlt="Aşınmış lastik dişleri yakın çekim"
        meta={['Lastik hesaplayıcı', 'Diş derinliği', 'Bakım takvimi']}
      />

      <section className="tire-tool">
        <div className="tire-tool-visual">
          <TireDiagram math={math} />
        </div>
        <div className="tire-tool-controls">
          <span className="section-kicker">Lastik ölçüsü okuyucu</span>
          <h2>{math.width}/{math.profile} R{math.rim}</h2>
          <div className="size-inputs">
            <label>
              <span>Taban (mm)</span>
              <input type="number" value={size.width} onChange={(event) => setSize({ ...size, width: event.target.value })} />
            </label>
            <label>
              <span>Yanak oranı (%)</span>
              <input type="number" value={size.profile} onChange={(event) => setSize({ ...size, profile: event.target.value })} />
            </label>
            <label>
              <span>Jant (inç)</span>
              <input type="number" value={size.rim} onChange={(event) => setSize({ ...size, rim: event.target.value })} />
            </label>
          </div>
          <div className="calc-outputs">
            <div><span>Yanak yüksekliği</span><strong>{math.sidewall.toFixed(1)} mm</strong></div>
            <div><span>Dış çap</span><strong>{math.diameter.toFixed(0)} mm</strong></div>
            <div><span>Çevre</span><strong>{math.circumference.toFixed(2)} m</strong></div>
            <div><span>1 km’de tur</span><strong>{math.revs.toFixed(0)}</strong></div>
          </div>
          <div className="formula-note">
            <Icon name="Info" size={16} />
            <span>205 = taban genişliği, 55 = yanak/taban oranı, R16 = jant çapı (inç).</span>
          </div>
        </div>
      </section>

      <section className="compare-tool">
        <div className="compare-tool-head">
          <div>
            <span className="section-kicker">Alternatif ölçü</span>
            <h2>Lastik değişimi neyi değiştirir?</h2>
            <p>Mevcut ölçü ile alternatif ölçüyü karşılaştır; hız göstergesi sapmasını ve çap farkını gör.</p>
          </div>
          <div className="size-inputs compact">
            <label><span>Taban</span><input type="number" value={compareSize.width} onChange={(event) => setCompareSize({ ...compareSize, width: event.target.value })} /></label>
            <label><span>Yanak</span><input type="number" value={compareSize.profile} onChange={(event) => setCompareSize({ ...compareSize, profile: event.target.value })} /></label>
            <label><span>Jant</span><input type="number" value={compareSize.rim} onChange={(event) => setCompareSize({ ...compareSize, rim: event.target.value })} /></label>
          </div>
        </div>
        <div className="compare-results">
          <div>
            <span>Çap farkı</span>
            <strong className={Math.abs(diameterDiff) > 10 ? 'is-warn' : ''}>{diameterDiff > 0 ? '+' : ''}{diameterDiff.toFixed(0)} mm</strong>
          </div>
          <div>
            <span>Gösterge sapması</span>
            <strong className={Math.abs(speedError) > 2 ? 'is-warn' : ''}>{speedError > 0 ? '+' : ''}{speedError.toFixed(1)}%</strong>
          </div>
          <div>
            <span>100 km/s gerçek hız</span>
            <strong>{speedAt100.toFixed(0)} km/s</strong>
          </div>
          <p>
            {Math.abs(speedError) > 3
              ? 'Fark %3’ün üzerinde. Hız göstergesi ve ABS/ESP kalibrasyonu etkilenebilir; üreticinin onayladığı ölçüleri kullan.'
              : 'Fark küçük görünüyor. Yine de üreticinin izin verdiği ölçü aralığında kaldığından emin ol.'}
          </p>
        </div>
      </section>

      <section className="content-section">
        <LessonFigure
          imageKey="workshop"
          alt="Serviste lift üzerinde bakım yapılan araçlar"
          kicker="Gerçek görsel"
          title="Bakım neden kayıt altına alınmalı?"
          caption="Periyodik bakımda yağ, filtre, fren hidroliği ve kayışlar birlikte kontrol edilir. Faturalı bakım geçmişi, ikinci elde aracın değerini ve güvenilirliğini doğrudan artırır."
        />
      </section>

      <section className="content-section tread-section">
        <div className="section-title-row">
          <div>
            <span className="section-kicker">Diş derinliği</span>
            <h2>Ne zaman lastik değiştirilmeli?</h2>
          </div>
          <span className="section-rule" />
        </div>
        <div className={`tread-card is-${treadState}`}>
          <div className="tread-copy">
            <span className="tread-value">{tread.toFixed(1)} mm</span>
            <p>
              {treadState === 'danger'
                ? 'Yasal sınırın altında veya sınırda. Islak zeminde aquaplaning riski çok yüksek; lastiği hemen değiştir.'
                : treadState === 'warning'
                  ? '3 mm altı. Kuru havada idare eder ama ıslak zeminde fren mesafesi uzar. Kısa sürede değiştir.'
                  : 'Güvenli aralık. Yine de düzenli kontrol et; dişler düzensiz aşınıyorsa rot/balans ayarı gerekebilir.'}
            </p>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="0.1"
            value={tread}
            onChange={(event) => setTread(Number(event.target.value))}
            aria-label="Diş derinliği"
          />
          <div className="tread-scale">
            <span>1 mm</span><span>1,6 mm yasal</span><span>3 mm öneri</span><span>8 mm</span>
          </div>
        </div>
        <div className="card-grid three">
          <article className="info-card"><h3>DOT kodu</h3><p>Yanaktaki 4 haneli DOT kodu hafta ve yıl bilgisini verir. Örneğin 2424, 2024’ün 24. haftasında üretildiğini gösterir.</p></article>
          <article className="info-card"><h3>Basınç</h3><p>Önerilen basınç sürücü kapısı veya yakıt kapağı etiketinde yazar. Ayda bir ve uzun yol öncesi soğuk lastikte kontrol et.</p></article>
          <article className="info-card"><h3>Düzensiz aşınma</h3><p>Dış/İç kenardan aşınma basınç, ortadan aşınma fazla basınç, noktasal aşınma balans sorunu işareti olabilir.</p></article>
        </div>
      </section>

      <section className="content-section">
        <div className="section-title-row">
          <div>
            <span className="section-kicker">Bakım takvimi</span>
            <h2>Hangi sıvı ne zaman?</h2>
          </div>
          <span className="section-rule" />
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Kalem</th><th>Görevi</th><th>Aralık</th></tr></thead>
            <tbody>
              {maintenanceRows.map((row) => (
                <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-section">
        <div className="checklist-card">
          <div className="checklist-head">
            <div>
              <span className="section-kicker">Kontrol listesi</span>
              <h2>Aylık araç kontrolü</h2>
            </div>
            <div className="checklist-progress"><strong>{checked.length}/{9}</strong></div>
          </div>
          <div className="progress-track"><span style={{ width: `${(checked.length / 9) * 100}%` }} /></div>
          <div className="checklist-items">
            {[
              'Lastik basınçları (soğuk lastikte)',
              'Lastik diş derinliği ve yanak hasarı',
              'Motor yağı seviyesi',
              'Soğutma sıvısı seviyesi',
              'Fren hidroliği seviyesi',
              'Cam suyu',
              'Tüm farlar ve sinyaller',
              'Silecek lastikleri',
              'Akü kutup başları ve şarj',
            ].map((item, index) => {
              const active = checked.includes(index)
              return (
                <button key={item} className={`checklist-item ${active ? 'is-checked' : ''}`} onClick={() => toggle(index)}>
                  <span className="check-box">{active && <Icon name="Check" size={14} />}</span>
                  <span>{item}</span>
                </button>
              )
            })}
          </div>
          {checked.length > 0 && <button className="text-button" onClick={clear}><Icon name="RotateCcw" size={15} /> Listeyi sıfırla</button>}
        </div>
      </section>

      <ModuleFooter slug="lastik-bakim" />
    </div>
  )
}
