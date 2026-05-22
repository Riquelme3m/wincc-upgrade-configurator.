import { useState, useCallback } from 'react'
import * as XLSX from 'xlsx'
import { lookupMlfb } from './data/upgrades'
import { PrimaryButton, SecondaryButton } from './components/Button'

const STEPS = ['Licença', 'Quantidade', 'Resultado']

const REFERENCES = [
  { label: 'WinCC Unified V16 — Delivery Release', url: 'https://support.industry.siemens.com/cs/document/109771777/delivery-release-simatic-wincc-unified-v16?lc=en-ch' },
  { label: 'WinCC Unified V17 — Delivery Release', url: 'https://support.industry.siemens.com/cs/document/109792165/delivery-release-simatic-wincc-unified-v17-es-rt?lc=en-sg' },
  { label: 'WinCC Unified V18 — Delivery Release', url: 'https://www.industry-mobile-support.siemens-info.com/en/article/detail/109807122' },
  { label: 'WinCC Unified V19 — Delivery Release', url: 'https://support.industry.siemens.com/cs/document/109820987/delivery-release-simatic-wincc-unified-v19-es-rt?dti=0&dl=en&lc=pt-AO' },
  { label: 'WinCC Unified V20 — Delivery Release', url: 'https://support.industry.siemens.com/cs/document/109963696/delivery-release-wincc-unified-v20-es-rt-?dti=0&dl=en&lc=pt-AO' },
  { label: 'WinCC Unified V21 — Sales & Delivery Release', url: 'https://support.industry.siemens.com/cs/document/109994474/sales-and-delivery-release-simatic-wincc-v21?dti=0&lc=en-TN' },
]

// ── HERO SIDEBAR ──────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{
      background: '#080a0b', borderRight: '1px solid rgba(255,255,255,0.05)',
      padding: '44px 32px', display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', position: 'sticky', top: 0,
      height: '100vh', overflow: 'hidden',
    }}>
      {/* Decorative bg */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,153,153,0.07) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: 40, left: -30, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,153,153,0.04) 0%, transparent 70%)' }} />
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.03 }}>
          <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#009999" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ marginBottom: 36 }}>
          <svg viewBox="0 0 140 24" width="110">
            <text x="0" y="20" fontFamily="Rajdhani,sans-serif" fontWeight="700" fontSize="24" fill="#009999" letterSpacing="2">SIEMENS</text>
          </svg>
          <div style={{ width: 36, height: 2, background: 'linear-gradient(90deg,var(--accent),transparent)', marginTop: 8 }} />
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: 10 }}>
          WinCC Unified<br /><span style={{ color: 'var(--accent)' }}>Migrador de Licenças</span>
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: 220, marginBottom: 28 }}>
          Calcule automaticamente a rota de upgrade de qualquer licença WinCC Unified (V16–V20) para a versão mais atual.
        </p>

        {/* Guide boxes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* ES guide */}
          <div style={{ padding: '14px 16px', background: 'rgba(0,153,153,0.06)', border: '1px solid var(--accent-border)', borderRadius: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
              <div style={{ width: 20, height: 20, borderRadius: 5, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>ES</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-accent)', fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>Licença de Engenharia</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              O upgrade para V21 é feito em <strong style={{ color: 'var(--text-primary)' }}>1 único passo direto</strong>, independente da versão atual (V16 a V20). Uma licença cobre todo o caminho.
            </p>
          </div>

          {/* RT guide */}
          <div style={{ padding: '14px 16px', background: 'rgba(255,153,0,0.05)', border: '1px solid rgba(255,153,0,0.2)', borderRadius: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
              <div style={{ width: 20, height: 20, borderRadius: 5, background: '#cc8800', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>RT</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#ffaa33', fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>Licença Runtime</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              O upgrade segue uma rota em <strong style={{ color: 'var(--text-primary)' }}>etapas intermediárias</strong>, respeitando saltos máximos de 2 versões por passo: V16→V18→V20→V21, V17→V19→V21, V18→V20→V21 etc.
            </p>
          </div>

          {/* Disclaimer */}
          <div style={{ padding: '12px 14px', background: 'rgba(204,51,0,0.05)', border: '1px solid rgba(204,51,0,0.2)', borderRadius: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,100,50,0.8)', marginBottom: 5, fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>⚠ AVISO IMPORTANTE</div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Esta é uma ferramenta auxiliar, <strong style={{ color: 'rgba(255,255,255,0.4)' }}>não oficial da Siemens</strong>. A Siemens não se responsabiliza por especificações geradas aqui. Para uso oficial, utilize o{' '}
              <a href="https://tiaselectiontool.siemens.com/#/New-Device" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>TIA Selection Tool</a>.
            </p>
          </div>
        </div>
      </div>

      {/* References */}
      {/* <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 8, fontFamily: 'var(--font-display)' }}>REFERÊNCIAS TÉCNICAS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {REFERENCES.map(r => (
            <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" style={{
              fontSize: 10, color: '#334455',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5,
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = '#334455'}
            >
              <span style={{ color: 'var(--accent)', fontSize: 8 }}>↗</span>
              {r.label}
            </a>
          ))}
        </div>
      </div> */}
    </div>
  )
}

// ── STEP INDICATOR ────────────────────────────────────────────────────────────
function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', rowGap: 8 }}>
      {STEPS.map((label, i) => {
        const num = i + 1
        const done = num < current
        const active = num === current
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-display)',
                background: done ? 'var(--accent)' : active ? 'var(--accent-dim)' : 'rgba(255,255,255,0.04)',
                border: active ? '1.5px solid var(--accent)' : done ? 'none' : '1px solid var(--border)',
                color: done ? '#fff' : active ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'all 0.2s', flexShrink: 0,
              }}>{done ? '✓' : num}</div>
              <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, color: active ? 'var(--text-primary)' : done ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ width: 24, height: 1, margin: '0 6px', background: done ? 'var(--accent-border)' : 'var(--border)', transition: 'background 0.2s' }} />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── MLFB TAG ──────────────────────────────────────────────────────────────────
function MlfbTag({ mlfb }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '12px',
      background: 'rgba(0,153,153,0.08)', border: '1px solid rgba(0,153,153,0.22)',
      color: 'var(--text-accent)', padding: '3px 10px', borderRadius: 5,
      letterSpacing: '0.03em', whiteSpace: 'nowrap', display: 'inline-block',
    }}>{mlfb}</span>
  )
}

// ── UPGRADE TIMELINE ──────────────────────────────────────────────────────────
function UpgradeTimeline({ result, qty }) {
  if (result.type === 'ES') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', rowGap: 10, marginBottom: 24 }}>
        <TimelineNode label={result.version} sub="Versão atual" accent="#445566" />
        <TimelineArrow label="Upgrade direto" />
        <TimelineNode label="V21" sub="Versão atual" accent="var(--accent)" active />
      </div>
    )
  }
  const nodes = [result.version, ...result.steps.map(s => s.label.split('→')[1])]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', rowGap: 10, marginBottom: 24 }}>
      {nodes.map((n, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
          <TimelineNode label={n} sub={i === 0 ? 'Versão atual' : i === nodes.length - 1 ? 'Destino' : `Passo ${i}`} accent={i === nodes.length - 1 ? 'var(--accent)' : '#445566'} active={i === nodes.length - 1} />
          {i < nodes.length - 1 && <TimelineArrow label={result.steps[i]?.label} />}
        </div>
      ))}
    </div>
  )
}

function TimelineNode({ label, sub, accent, active }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{
        width: 52, height: 52, borderRadius: 10,
        border: `2px solid ${accent}`,
        background: active ? 'rgba(0,153,153,0.1)' : 'var(--bg-card)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, fontWeight: 800, color: active ? 'var(--text-accent)' : 'var(--text-secondary)',
        fontFamily: 'var(--font-display)', letterSpacing: '0.02em',
        boxShadow: active ? '0 0 16px rgba(0,153,153,0.15)' : 'none',
        transition: 'all 0.2s',
      }}>{label}</div>
      <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>{sub}</span>
    </div>
  )
}

function TimelineArrow({ label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '0 4px', marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <div style={{ width: 28, height: 1, background: 'var(--accent-border)' }} />
        <span style={{ color: 'var(--accent)', fontSize: 12 }}>→</span>
      </div>
      <span style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3, whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>{label}</span>
    </div>
  )
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState(1)
  const [mlfb, setMlfb] = useState('')
  const [result, setResult] = useState(null)
  const [qty, setQty] = useState(1)

  const handleMlfbChange = (v) => {
    const val = v.toUpperCase()
    setMlfb(val)
    setResult(val.length >= 10 ? lookupMlfb(val) : null)
  }

  const setQtyVal = v => setQty(Math.max(1, parseInt(v) || 1))

  const buildLines = useCallback(() => {
    if (!result) return []
    if (result.type === 'ES') {
      return [{ name: result.upgradeName, mlfb: result.upgradeMlfb, qty, delivery: 'OSD — Download' }]
    }
    return result.steps.map(s => ({ name: s.name, mlfb: s.mlfb, qty, delivery: 'OSD — Download' }))
  }, [result, qty])

  const exportExcel = useCallback(() => {
    const lines = buildLines()
    const wb = XLSX.utils.book_new()
    const rows = [
      ['Item / Descrição', 'MLFB', 'Quantidade', 'Método de Entrega'],
      ...lines.map(l => [l.name, l.mlfb, l.qty, l.delivery]),
    ]
    const ws = XLSX.utils.aoa_to_sheet(rows)
    ws['!cols'] = [{ wch: 56 }, { wch: 24 }, { wch: 12 }, { wch: 22 }]
    XLSX.utils.book_append_sheet(wb, ws, 'Upgrade WinCC Unified')
    XLSX.writeFile(wb, 'WinCC_Unified_Upgrade.xlsx')
  }, [buildLines])

  const reset = () => { setStep(1); setMlfb(''); setResult(null); setQty(1) }

  const TITLES = {
    1: 'Informe o MLFB da licença a ser atualizada',
    2: 'Quantas licenças deseja migrar?',
    3: 'Rota de upgrade calculada',
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 900

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '300px 1fr' }}>
      <style>{`
        @media (max-width: 900px) { .hero-sidebar { display: none !important; } .main-pad { padding: 24px 16px 48px !important; } }
      `}</style>

      {!isMobile && <div className="hero-sidebar"><Hero /></div>}

      <div className="main-pad" style={{ padding: isMobile ? '28px 18px 48px' : '44px 52px', background: 'var(--bg-page)', minHeight: '100vh', overflowY: 'auto' }}>

        {isMobile && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.05em' }}>SIEMENS</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>WinCC Unified — Migrador de Licenças</div>
          </div>
        )}

        <StepIndicator current={step} />

        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '20px' : '22px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
            {TITLES[step]}
          </h2>
        </div>

        <div key={step} className="animate-in">

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <div>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
                Insira o MLFB da licença WinCC Unified que deseja atualizar para a V21. O sistema reconhecerá automaticamente a licença e calculará a rota de upgrade.
              </p>

              {/* Input */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.08em', display: 'block', marginBottom: 8, fontFamily: 'var(--font-display)' }}>
                  MLFB DA LICENÇA ATUAL
                  <span style={{ marginLeft: 6, fontSize: 10, color: 'var(--text-muted)', fontWeight: 400 }}>
                    ⓘ Código único de produto Siemens — encontrado na nota fiscal, certificado ou etiqueta da licença
                  </span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    value={mlfb}
                    onChange={e => handleMlfbChange(e.target.value)}
                    placeholder="Ex: 6AV2151-0XB01-6LA5"
                    spellCheck={false}
                    style={{
                      width: '100%', padding: '14px 48px 14px 14px',
                      background: 'var(--bg-input)',
                      border: `1px solid ${result ? 'rgba(0,153,153,0.5)' : mlfb.length > 8 && !result ? 'rgba(204,51,0,0.5)' : 'var(--border)'}`,
                      borderRadius: 10, color: 'var(--text-primary)',
                      fontSize: 16, fontFamily: 'var(--font-mono)', outline: 'none',
                      letterSpacing: '0.04em', transition: 'border-color 0.2s',
                    }}
                    onFocus={e => { if (!result) e.target.style.borderColor = 'var(--accent-border)' }}
                    onBlur={e => { if (!result) e.target.style.borderColor = 'var(--border)' }}
                  />
                  {result && <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--accent)', fontSize: 18 }}>✓</span>}
                  {!result && mlfb.length > 8 && <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#cc3300', fontSize: 18 }}>✗</span>}
                </div>

                {/* Recognition feedback */}
                {result && (
                  <div className="animate-in" style={{ marginTop: 12, padding: '12px 16px', background: 'rgba(0,153,153,0.06)', border: '1px solid var(--accent-border)', borderRadius: 8, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 3, fontFamily: 'var(--font-display)' }}>LICENÇA RECONHECIDA</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{result.name}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, background: result.type === 'ES' ? 'rgba(0,153,153,0.15)' : 'rgba(204,136,0,0.15)', color: result.type === 'ES' ? 'var(--text-accent)' : '#ffaa33', border: `1px solid ${result.type === 'ES' ? 'var(--accent-border)' : 'rgba(204,136,0,0.3)'}`, padding: '3px 10px', borderRadius: 5 }}>
                        {result.type === 'ES' ? 'Engenharia' : 'Runtime'}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)', border: '1px solid var(--border)', padding: '3px 10px', borderRadius: 5 }}>
                        {result.version}
                      </span>
                    </div>
                  </div>
                )}

                {!result && mlfb.length > 8 && (
                  <div className="animate-in" style={{ marginTop: 10, padding: '10px 14px', background: 'rgba(204,51,0,0.06)', border: '1px solid rgba(204,51,0,0.25)', borderRadius: 7 }}>
                    <p style={{ fontSize: 13, color: 'rgba(255,100,50,0.8)', lineHeight: 1.5 }}>
                      MLFB não encontrado na base de dados. Verifique se o código está correto. Se tiver dúvidas, consulte um consultor Siemens.
                    </p>
                  </div>
                )}
              </div>

              <PrimaryButton onClick={() => setStep(2)} disabled={!result}>
                Próximo →
              </PrimaryButton>
            </div>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <div>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
                A quantidade informada será aplicada a <strong style={{ color: 'var(--text-primary)' }}>todas</strong> as licenças de upgrade da rota calculada.
              </p>

              {/* License summary */}
              <div style={{ padding: '14px 18px', background: 'rgba(0,153,153,0.05)', border: '1px solid var(--accent-border)', borderRadius: 10, marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 2, fontFamily: 'var(--font-display)' }}>LICENÇA SELECIONADA</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{result?.name}</div>
                </div>
                <MlfbTag mlfb={mlfb} />
              </div>

              {/* Qty input */}
              <div style={{ padding: '22px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, marginBottom: 28 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.08em', marginBottom: 14, fontFamily: 'var(--font-display)' }}>
                  QUANTIDADE DE LICENÇAS
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button onClick={() => setQtyVal(qty - 1)} style={btnStyle}>−</button>
                  <input type="number" value={qty} min={1} onChange={e => setQtyVal(e.target.value)} style={{ width: 80, height: 46, textAlign: 'center', background: 'var(--bg-input)', border: '1px solid var(--accent-border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-body)', outline: 'none' }} />
                  <button onClick={() => setQtyVal(qty + 1)} style={btnStyle}>+</button>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{qty === 1 ? 'unidade' : 'unidades'}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <SecondaryButton onClick={() => setStep(1)}>← Voltar</SecondaryButton>
                <PrimaryButton onClick={() => setStep(3)}>Ver rota de upgrade →</PrimaryButton>
              </div>
            </div>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && result && (() => {
            const lines = buildLines()
            return (
              <div>
                {/* Summary header */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10, marginBottom: 24, padding: '16px 18px', background: 'rgba(0,153,153,0.05)', border: '1px solid var(--accent-border)', borderRadius: 10 }}>
                  {[
                    { label: 'Licença',    value: result.name },
                    { label: 'Tipo',       value: result.type === 'ES' ? 'Engenharia' : 'Runtime' },
                    { label: 'Versão',     value: `${result.version} → V21` },
                    { label: 'Quantidade', value: `${qty} unidade${qty > 1 ? 's' : ''}` },
                    { label: 'Passos',     value: result.type === 'ES' ? '1 (direto)' : `${result.steps.length}` },
                    { label: 'Entrega',    value: 'OSD — Download' },
                  ].map(item => (
                    <div key={item.label}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', fontFamily: 'var(--font-display)' }}>{item.label.toUpperCase()}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 3, fontWeight: 500 }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <div style={{ marginBottom: 22 }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 14, fontFamily: 'var(--font-display)' }}>ROTA DE UPGRADE</p>
                  <UpgradeTimeline result={result} qty={qty} />
                </div>

                {/* Table */}
                <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
                    <thead>
                      <tr>
                        {['Item / Descrição', 'MLFB', 'Qtd', 'Entrega'].map((h, i) => (
                          <th key={h} style={{ padding: '11px 14px', textAlign: i === 2 ? 'center' : 'left', fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {lines.map((l, i) => (
                        <tr key={i} style={{ borderBottom: i < lines.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                          <td style={{ padding: '13px 14px', fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{l.name}</td>
                          <td style={{ padding: '13px 14px' }}><MlfbTag mlfb={l.mlfb} /></td>
                          <td style={{ padding: '13px 14px', textAlign: 'center', fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>{l.qty}</td>
                          <td style={{ padding: '13px 14px', fontSize: 13, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{l.delivery}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ textAlign: 'right', fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
                  Total: <strong style={{ color: 'var(--text-primary)' }}>{lines.reduce((a, l) => a + l.qty, 0)}</strong> licenças
                </div>

                {/* Consultant note */}
                <div style={{ padding: '12px 16px', background: 'rgba(0,153,153,0.04)', border: '1px solid var(--accent-border)', borderRadius: 8, marginBottom: 20, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  💬 <strong style={{ color: 'var(--text-secondary)' }}>Dúvidas sobre o upgrade?</strong> Consulte um consultor Siemens ou utilize a ferramenta oficial:{' '}
                  <a href="https://tiaselectiontool.siemens.com/#/New-Device" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>TIA Selection Tool</a>.
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <SecondaryButton onClick={() => setStep(2)}>← Voltar</SecondaryButton>
                  <PrimaryButton onClick={exportExcel}>↓ Exportar para Excel</PrimaryButton>
                  <SecondaryButton onClick={reset}>↺ Nova migração</SecondaryButton>
                </div>
              </div>
            )
          })()}
        </div>
      </div>
    </div>
  )
}

const btnStyle = {
  width: 46, height: 46, borderRadius: 8,
  border: '1px solid var(--border)', background: 'var(--bg-card)',
  color: 'var(--text-primary)', fontSize: 22, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.15s',
}
