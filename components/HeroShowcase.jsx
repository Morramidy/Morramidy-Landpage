"use client";

import { useState, useId } from "react";
import {
  LayoutDashboard, CalendarDays, ChevronDown, ShoppingBag, UsersRound, Wallet,
  ArrowUpRight, Layers, ChartNoAxesCombined,
} from "lucide-react";
import styles from "./HeroShowcase.module.css";

const metrics = [
  {
    name: "Receita", label: "Receita total", icon: Wallet, color: "#409aff",
    series: [18, 32, 30, 42, 39, 48, 63, 57, 59, 81, 77, 94],
    totals: ["R$ 32.460", "R$ 128.450", "R$ 363.890"],
    changes: ["9,4", "18,6", "16,7"],
    channels: [54, 31, 15],
  },
  {
    name: "Pedidos", label: "Pedidos", icon: ShoppingBag, color: "#33d8b0",
    series: [24, 24, 44, 36, 32, 52, 49, 70, 58, 75, 69, 89],
    totals: ["356", "1.284", "3.639"],
    changes: ["6,5", "12,4", "11,1"],
    channels: [48, 34, 18],
  },
  {
    name: "Clientes", label: "Novos clientes", icon: UsersRound, color: "#ac8aff",
    series: [21, 37, 34, 27, 51, 57, 49, 57, 77, 68, 86, 91],
    totals: ["84", "342", "1.026"],
    changes: ["5,1", "8,2", "14,3"],
    channels: [60, 19, 21],
  },
];

const periods = [7, 30, 90];
const sources = ["Loja online", "Venda direta", "Parceiros"];

function Trend({ metric, period, compact = false }) {
  const fill = useId();
  const values = metric.series.slice(period === 0 ? -7 : 0);
  const points = values.map((value, i) => [
    (i * 300) / (values.length - 1),
    100 - value + (period === 2 ? Math.sin(i * 2) * 8 : 0),
  ]);
  const path = points.reduce((line, [x, y], i) => {
    if (!i) return `M0 ${y}`;
    const [prevX, prevY] = points[i - 1];
    const mid = (prevX + x) / 2;
    return `${line} C${mid} ${prevY} ${mid} ${y} ${x} ${y}`;
  }, "");

  return (
    <svg
      className={compact ? styles.spark : styles.plot}
      viewBox="0 0 300 110"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fill} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor={metric.color} stopOpacity=".37" />
          <stop offset="1" stopColor={metric.color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} V110 H0 Z`} fill={`url(#${fill})`} />
      <path d={path} fill="none" stroke={metric.color} strokeWidth={compact ? 1.6 : 2.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function HeroShowcase() {
  const [period, setPeriod] = useState(1);
  const [section, setSection] = useState(0);
  const selected = metrics[Math.max(0, section - 1)];
  const options = [{ name: "Visão geral", icon: LayoutDashboard }, ...metrics];
  const [first, second] = selected.channels;

  return (
    <figure className={styles.showcase} aria-label="Demonstração interativa do sistema Nexo">
      <div className={styles.console}>
        <div className={styles.sidebar}>
          <div className={styles.brand}><Layers size={23} strokeWidth={2.5} aria-hidden />Nexo</div>
          <div className={styles.navigation} role="group" aria-label="Visões do sistema de exemplo">
            {options.map(({ name, icon: Icon }, index) => (
              <button key={name} type="button" aria-pressed={section === index} onClick={() => setSection(index)}>
                <Icon size={16} aria-hidden />{name}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.workspace}>
          <div className={styles.toolbar}>
            <strong>{options[section].name}</strong>
            <div className={styles.filter}>
              <CalendarDays size={14} aria-hidden />
              <select
                aria-label="Período do painel de exemplo"
                value={period}
                onChange={(event) => setPeriod(Number(event.target.value))}
              >
                {periods.map((days, index) => <option key={days} value={index}>Últimos {days} dias</option>)}
              </select>
              <ChevronDown size={14} aria-hidden />
            </div>
          </div>
          <div className={styles.metrics} aria-live="polite">
            {metrics.map((metric, i) => (
              <button
                type="button"
                className={styles.metric}
                key={metric.name}
                style={{ "--accent": metric.color }}
                onClick={() => setSection(section === i + 1 ? 0 : i + 1)}
                aria-pressed={section === i + 1}
              >
                <span className={styles.label}><metric.icon size={15} aria-hidden />{metric.label}</span>
                <strong>{metric.totals[period]}</strong>
                <span className={styles.growth}><ArrowUpRight size={13} aria-hidden />{metric.changes[period]}%</span>
                <Trend metric={metric} period={period} compact />
              </button>
            ))}
          </div>
          <div className={styles.charts}>
            <div className={styles.history}>
              <span><ChartNoAxesCombined size={16} aria-hidden />{selected.label}</span>
              <Trend key={period + selected.name} metric={selected} period={period} />
              <div className={styles.axis}>
                <span>Há {periods[period]} dias</span>
                <span>Hoje</span>
              </div>
            </div>
            <div className={styles.breakdown}>
              <span>{selected.name} por canal</span>
              <div className={styles.ring} aria-hidden style={{
                background: `conic-gradient(#409aff ${first}%, #33d8b0 ${first}% ${first + second}%, #ac8aff ${first + second}%)`,
              }} />
              <ul>
                {sources.map((source, i) => (
                  <li key={source} style={{ "--accent": metrics[i].color }}>{source}<b>{selected.channels[i]}%</b></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Nexo · Demonstração interativa com dados fictícios</figcaption>
    </figure>
  );
}
