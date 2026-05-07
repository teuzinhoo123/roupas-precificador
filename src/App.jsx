import React, { useState, useMemo } from 'react';
import './App.css';

// ─── Formatador de moeda ───────────────────────────────────────────────────
const fmt = (v) =>
  Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ─── Ícones SVG inline ────────────────────────────────────────────────────
const Icon = {
  Scissors: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>
      <line x1="20" y1="4" x2="8.12" y2="15.88"/>
      <line x1="14.47" y1="14.48" x2="20" y2="20"/>
      <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>
  ),
  Clock: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  Bolt: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  TrendingUp: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  Package: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  Truck: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1" y="3" width="15" height="13" rx="1"/>
      <path d="M16 8h4l3 3v5h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  Receipt: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  Sparkle: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
    </svg>
  ),
};

// ─── Campo de entrada numérico ─────────────────────────────────────────────
function NumInput({ id, label, value, onChange, prefix, suffix, hint }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">{label}</label>
      {hint && <span className="field-hint">{hint}</span>}
      <div className="input-wrap">
        {prefix && <span className="input-affix prefix">{prefix}</span>}
        <input
          id={id}
          type="number"
          min="0"
          step="any"
          className={`field-input${prefix ? ' has-prefix' : ''}${suffix ? ' has-suffix' : ''}`}
          value={value}
          onChange={e => onChange(e.target.value === '' ? '' : parseFloat(e.target.value) || 0)}
          onFocus={e => e.target.select()}
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>
    </div>
  );
}

// ─── Seção do formulário ───────────────────────────────────────────────────
function FormSection({ icon, title, children }) {
  return (
    <section className="form-section">
      <div className="form-section-header">
        <span className="section-icon">{icon}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="form-section-body">{children}</div>
    </section>
  );
}

// ─── Linha de resumo ───────────────────────────────────────────────────────
function SummaryRow({ label, value, muted, bold }) {
  return (
    <div className={`summary-row${muted ? ' muted' : ''}${bold ? ' bold' : ''}`}>
      <span className="summary-label">{label}</span>
      <span className="summary-value">{value}</span>
    </div>
  );
}

// ─── App principal ─────────────────────────────────────────────────────────
export default function App() {
  const [precoTecido, setPrecoTecido] = useState(45);
  const [qtdTecido, setQtdTecido]     = useState(2);
  const [aviamentos, setAviamentos]   = useState(15);
  const [tempo, setTempo]             = useState(4);
  const [valorHora, setValorHora]     = useState(30);
  const [custosFixos, setCustosFixos] = useState(10);
  const [margem, setMargem]           = useState(40);
  const [frete, setFrete]             = useState(18);

  const n = (v) => parseFloat(v) || 0;

  const calc = useMemo(() => {
    const materiais  = n(precoTecido) * n(qtdTecido) + n(aviamentos);
    const maoDeObra  = n(tempo) * n(valorHora);
    const producao   = materiais + maoDeObra + n(custosFixos);
    const lucro      = producao * (n(margem) / 100);
    const venda      = producao + lucro;
    const total      = venda + n(frete);
    const margemPct  = producao > 0 ? ((lucro / total) * 100).toFixed(1) : '0.0';
    return { materiais, maoDeObra, producao, lucro, venda, total, margemPct };
  }, [precoTecido, qtdTecido, aviamentos, tempo, valorHora, custosFixos, margem, frete]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">
            <Icon.Scissors />
          </div>
          <div>
            <h1 className="header-title">Precificador</h1>
            <p className="header-subtitle">Roupas sob medida</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="layout-grid">

          {/* ── Coluna esquerda: Formulário ── */}
          <div className="form-column">

            <FormSection icon={<Icon.Scissors />} title="Materiais">
              <NumInput
                id="preco-tecido"
                label="Preço do tecido por metro"
                value={precoTecido}
                onChange={setPrecoTecido}
                prefix="R$"
              />
              <NumInput
                id="qtd-tecido"
                label="Quantidade de tecido utilizada"
                value={qtdTecido}
                onChange={setQtdTecido}
                suffix="m"
              />
              <NumInput
                id="aviamentos"
                label="Aviamentos e extras"
                value={aviamentos}
                onChange={setAviamentos}
                prefix="R$"
                hint="zíperes, botões, entretela…"
              />
            </FormSection>

            <FormSection icon={<Icon.Clock />} title="Mão de obra">
              <NumInput
                id="tempo"
                label="Tempo estimado de confecção"
                value={tempo}
                onChange={setTempo}
                suffix="h"
              />
              <NumInput
                id="valor-hora"
                label="Valor da sua hora de trabalho"
                value={valorHora}
                onChange={setValorHora}
                prefix="R$"
              />
            </FormSection>

            <FormSection icon={<Icon.Bolt />} title="Custos fixos">
              <NumInput
                id="custos-fixos"
                label="Custos operacionais por peça"
                value={custosFixos}
                onChange={setCustosFixos}
                prefix="R$"
                hint="energia, desgaste de máquinas…"
              />
            </FormSection>

            <FormSection icon={<Icon.TrendingUp />} title="Margem de lucro">
              <NumInput
                id="margem"
                label="Margem desejada"
                value={margem}
                onChange={setMargem}
                suffix="%"
              />
            </FormSection>

            <FormSection icon={<Icon.Truck />} title="Frete">
              <NumInput
                id="frete"
                label="Valor do frete"
                value={frete}
                onChange={setFrete}
                prefix="R$"
              />
            </FormSection>
          </div>

          {/* ── Coluna direita: Resumo ── */}
          <aside className="summary-column">
            <div className="summary-card">
              <div className="summary-header">
                <Icon.Receipt />
                <span>Resumo da peça</span>
              </div>

              <div className="summary-block">
                <p className="summary-block-label">Materiais</p>
                <SummaryRow
                  label={`Tecido (${n(qtdTecido)}m × ${fmt(n(precoTecido))})`}
                  value={fmt(n(precoTecido) * n(qtdTecido))}
                  muted
                />
                <SummaryRow label="Aviamentos" value={fmt(n(aviamentos))} muted />
                <SummaryRow label="Subtotal materiais" value={fmt(calc.materiais)} bold />
              </div>

              <div className="summary-divider" />

              <div className="summary-block">
                <p className="summary-block-label">Mão de obra</p>
                <SummaryRow
                  label={`${n(tempo)}h × ${fmt(n(valorHora))}/h`}
                  value={fmt(calc.maoDeObra)}
                  muted
                />
              </div>

              <div className="summary-divider" />

              <div className="summary-block">
                <p className="summary-block-label">Produção total</p>
                <SummaryRow label="Materiais" value={fmt(calc.materiais)} muted />
                <SummaryRow label="Mão de obra" value={fmt(calc.maoDeObra)} muted />
                <SummaryRow label="Custos fixos" value={fmt(n(custosFixos))} muted />
                <SummaryRow label="Custo de produção" value={fmt(calc.producao)} bold />
              </div>

              <div className="summary-divider" />

              {/* Destaque do lucro */}
              <div className="profit-card">
                <div className="profit-header">
                  <Icon.Sparkle />
                  <span>Lucro líquido</span>
                  <span className="profit-pct">{n(margem)}% sobre custo</span>
                </div>
                <p className="profit-value">{fmt(calc.lucro)}</p>
                <p className="profit-sub">representa {calc.margemPct}% do preço final</p>
              </div>

              <div className="summary-divider" />

              <div className="summary-block">
                <SummaryRow label="Custo de produção" value={fmt(calc.producao)} />
                <SummaryRow label={`Lucro (${n(margem)}%)`} value={fmt(calc.lucro)} />
                <SummaryRow label="Preço de venda" value={fmt(calc.venda)} bold />
                <SummaryRow label="Frete" value={fmt(n(frete))} muted />
              </div>

              {/* Total final */}
              <div className="total-card">
                <div className="total-header">
                  <Icon.Package />
                  <span>Total para o cliente</span>
                </div>
                <p className="total-value">{fmt(calc.total)}</p>
              </div>
            </div>

            <p className="summary-footer">
              Valores calculados automaticamente · atualiza em tempo real
            </p>
          </aside>

        </div>
      </main>

      <footer className="app-footer">
        <p>Precificador de Roupas Sob Medida · Feito com React</p>
      </footer>
    </div>
  );
}
