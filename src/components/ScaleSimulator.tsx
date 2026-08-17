import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Layers, 
  Zap, 
  DollarSign, 
  ShieldAlert, 
  ArrowRight,
  RefreshCw,
  Server,
  CloudLightning
} from 'lucide-react';
import { ScaleMetrics } from '../types';

export const ScaleSimulator: React.FC = () => {
  const [scenario, setScenario] = useState<'500_per_day' | '100000_per_day_unmitigated' | '100000_per_day_scaled'>('100000_per_day_scaled');
  const [metrics, setMetrics] = useState<ScaleMetrics | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchMetrics = async (sc: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/v1/scale-simulation?scenario=${sc}`);
      const data = await res.json();
      if (data.success) {
        setMetrics(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics(scenario);
  }, [scenario]);

  return (
    <div className="space-y-8 pb-20">
      {/* Header Banner */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#2E2B27] shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#C5A880] tracking-widest uppercase font-semibold">
          <Activity className="w-4 h-4" />
          <span>Scale Resilience & Traffic Surge Laboratory</span>
        </div>

        <h1 className="font-serif text-2xl sm:text-4xl text-[#FAF8F5] font-light">
          Scale Scenario: 500 → 100,000 Visitors / Day
        </h1>

        <p className="text-xs sm:text-sm text-[#B8B0A4] max-w-3xl leading-relaxed">
          Simulate what happens when an influencer viral spotlight brings 100,000 visitors in a single day. 
          Observe real-time database saturation, lock contention, and the 4-tier scaling architecture that keeps Maison Hygia at sub-50ms latency.
        </p>
      </div>

      {/* Scenario Selector Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Scenario 1: 500 / day */}
        <button
          onClick={() => setScenario('500_per_day')}
          className={`p-5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
            scenario === '500_per_day'
              ? 'bg-[#FAF8F5] border-[#8C6D46] ring-2 ring-[#8C6D46]/30 shadow-md'
              : 'bg-white border-[#E7E2D8] hover:border-[#8C6D46]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase font-bold text-[#8C8375]">Baseline Traffic</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-[#1C1A17]">500 Visitors / Day</h3>
            <p className="text-xs text-[#5A5348] mt-1">Normal daily baseline traffic with low concurrency (~1.2 RPS).</p>
          </div>
          <span className="text-xs font-mono font-medium text-[#8C6D46]">$120 / month infra</span>
        </button>

        {/* Scenario 2: 100k Unmitigated */}
        <button
          onClick={() => setScenario('100000_per_day_unmitigated')}
          className={`p-5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
            scenario === '100000_per_day_unmitigated'
              ? 'bg-[#FFF5F5] border-red-600 ring-2 ring-red-600/30 shadow-md'
              : 'bg-white border-[#E7E2D8] hover:border-red-500'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase font-bold text-red-700">Viral Surge (Unmitigated)</span>
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-red-950">100,000 Visitors (Monolith)</h3>
            <p className="text-xs text-red-900 mt-1">Naive architecture without connection pooling, caching, or queues.</p>
          </div>
          <span className="text-xs font-mono font-bold text-red-700">38.4% Error Rate (Crash)</span>
        </button>

        {/* Scenario 3: 100k Scaled */}
        <button
          onClick={() => setScenario('100000_per_day_scaled')}
          className={`p-5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
            scenario === '100000_per_day_scaled'
              ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] ring-2 ring-[#C5A880]/40 shadow-lg'
              : 'bg-white border-[#E7E2D8] hover:border-[#1C1A17]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-mono uppercase font-bold ${scenario === '100000_per_day_scaled' ? 'text-[#C5A880]' : 'text-emerald-700'}`}>
              Viral Surge (Resilient)
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A880]" />
          </div>
          <div>
            <h3 className={`font-serif text-base font-semibold ${scenario === '100000_per_day_scaled' ? 'text-[#FAF8F5]' : 'text-[#1C1A17]'}`}>
              100,000 Visitors (Scaled)
            </h3>
            <p className={`text-xs mt-1 ${scenario === '100000_per_day_scaled' ? 'text-[#B8B0A4]' : 'text-[#5A5348]'}`}>
              Edge SWR caching, RDS Proxy pooling, Redis token locks & async SQS.
            </p>
          </div>
          <span className={`text-xs font-mono font-medium ${scenario === '100000_per_day_scaled' ? 'text-[#C5A880]' : 'text-[#8C6D46]'}`}>
            42ms P95 Latency • 99.99% Success
          </span>
        </button>
      </div>

      {/* Live Telemetry Dashboard */}
      {metrics && (
        <div className="bg-white rounded-3xl border border-[#E7E2D8] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#1C1A17]">
                Live Architectural Telemetry Gauges
              </h2>
              <p className="text-xs text-[#7A7265]">Simulated Real-Time Load & Cloud Metrics</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase ${
              metrics.errorRatePercent > 5 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {metrics.errorRatePercent > 5 ? 'Status: CRITICAL DEGRADATION' : 'Status: OPTIMAL RESILIENCE'}
            </span>
          </div>

          {/* 8 Gauge Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Metric 1: Peak RPS */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>Peak Concurrency</span>
                <CloudLightning className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className="font-mono text-xl font-bold text-[#1C1A17]">
                {metrics.peakRps.toFixed(1)} <span className="text-xs font-normal text-[#7A7265]">RPS</span>
              </div>
              <p className="text-[10px] text-[#8C8375]">{metrics.visitorsPerDay.toLocaleString()} daily users</p>
            </div>

            {/* Metric 2: P99 Latency */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>P99 Response Time</span>
                <Zap className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className={`font-mono text-xl font-bold ${metrics.p99LatencyMs > 2000 ? 'text-red-700' : 'text-[#1C1A17]'}`}>
                {metrics.p99LatencyMs} <span className="text-xs font-normal text-[#7A7265]">ms</span>
              </div>
              <p className="text-[10px] text-[#8C8375]">Avg: {metrics.avgLatencyMs}ms</p>
            </div>

            {/* Metric 3: DB CPU Usage */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>Postgres CPU Load</span>
                <Cpu className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className={`font-mono text-xl font-bold ${metrics.dbCpuUsagePercent > 80 ? 'text-red-700' : 'text-[#1C1A17]'}`}>
                {metrics.dbCpuUsagePercent}%
              </div>
              <div className="w-full bg-[#E5E0D5] h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${metrics.dbCpuUsagePercent > 80 ? 'bg-red-600' : 'bg-[#8C6D46]'}`} 
                  style={{ width: `${metrics.dbCpuUsagePercent}%` }} 
                />
              </div>
            </div>

            {/* Metric 4: DB Active Connections */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>DB Connections Pool</span>
                <Database className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className={`font-mono text-xl font-bold ${metrics.dbConnectionsActive >= metrics.dbMaxConnections ? 'text-red-700' : 'text-[#1C1A17]'}`}>
                {metrics.dbConnectionsActive} / {metrics.dbMaxConnections}
              </div>
              <p className="text-[10px] text-[#8C8375]">{metrics.dbMaxConnections >= 1000 ? 'PgBouncer / RDS Proxy' : 'Direct DB Pool'}</p>
            </div>

            {/* Metric 5: Cache Hit Ratio */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>Edge Cache Hit %</span>
                <Layers className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className="font-mono text-xl font-bold text-[#1C1A17]">
                {metrics.cacheHitRatioPercent}%
              </div>
              <p className="text-[10px] text-[#8C8375]">Origin DB offloaded</p>
            </div>

            {/* Metric 6: Inventory Lock Contention */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>Inventory Lock Wait</span>
                <Activity className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className={`font-mono text-xl font-bold ${metrics.inventoryLockWaitMs > 500 ? 'text-red-700' : 'text-[#1C1A17]'}`}>
                {metrics.inventoryLockWaitMs} <span className="text-xs font-normal text-[#7A7265]">ms</span>
              </div>
              <p className="text-[10px] text-[#8C8375]">{metrics.inventoryLockWaitMs > 500 ? 'Severe Row-Lock Contention' : 'Redis Token Semaphore'}</p>
            </div>

            {/* Metric 7: Error Rate */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>HTTP 5xx Error Rate</span>
                <AlertTriangle className={`w-3.5 h-3.5 ${metrics.errorRatePercent > 1 ? 'text-red-600' : 'text-[#8C6D46]'}`} />
              </div>
              <div className={`font-mono text-xl font-bold ${metrics.errorRatePercent > 1 ? 'text-red-700' : 'text-[#1C1A17]'}`}>
                {metrics.errorRatePercent.toFixed(2)}%
              </div>
              <p className="text-[10px] text-[#8C8375]">{metrics.errorRatePercent > 1 ? 'Dropped Checkouts' : 'Zero Dropped Orders'}</p>
            </div>

            {/* Metric 8: Cost per Month */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1">
              <div className="flex items-center justify-between text-[#7A7265] text-[11px] font-semibold uppercase">
                <span>Monthly Cloud Cost</span>
                <DollarSign className="w-3.5 h-3.5 text-[#8C6D46]" />
              </div>
              <div className="font-mono text-xl font-bold text-[#1C1A17]">
                ${metrics.estimatedCostPerMonth}
              </div>
              <p className="text-[10px] text-[#8C8375]">
                ${(metrics.estimatedCostPerMonth / (metrics.visitorsPerDay * 30)).toFixed(4)} / visitor
              </p>
            </div>
          </div>

          {/* Forensic Breakdown of Failures vs Active Mitigations */}
          {metrics.bottlenecksDetected.length > 0 ? (
            <div className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-700" />
                Forensic Analysis: What Breaks First Under Viral Load
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {metrics.bottlenecksDetected.map((b, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-red-200 text-red-900 font-mono text-[11px] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-[#F4F1EB] border border-[#E7E2D8] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C1A17] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Active Architectural Mitigations Defending 100k Visitors
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {metrics.activeMitigations.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-[#DFD9CE] text-[#1C1A17] font-medium text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6D46] shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step-by-Step Architecture Scaling Blueprint (4 Tiers) */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#2E2B27] space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono font-bold tracking-widest text-[#C5A880] uppercase">
            The 4-Tier Scaling Solution
          </div>
          <h3 className="font-serif text-2xl text-[#FAF8F5] font-light">
            How Maison Hygia Eliminates Bottlenecks at Scale
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Tier 1 */}
          <div className="p-5 rounded-2xl bg-[#2A2723] border border-[#3E3A34] space-y-2">
            <div className="flex items-center justify-between text-[#C5A880] font-bold">
              <span>TIER 1: Edge Caching with SWR</span>
              <span className="font-mono text-[10px]">Cloudflare CDN</span>
            </div>
            <p className="text-[#B8B0A4] leading-relaxed">
              Product catalog, images, and category pages are cached at 300+ global edge locations with <code className="text-[#C5A880]">s-maxage=300, stale-while-revalidate=86400</code>. 
              96% of product views never touch the origin database, reducing DB reads by 25x.
            </p>
          </div>

          {/* Tier 2 */}
          <div className="p-5 rounded-2xl bg-[#2A2723] border border-[#3E3A34] space-y-2">
            <div className="flex items-center justify-between text-[#C5A880] font-bold">
              <span>TIER 2: Connection Pool Proxy</span>
              <span className="font-mono text-[10px]">AWS RDS Proxy / PgBouncer</span>
            </div>
            <p className="text-[#B8B0A4] leading-relaxed">
              Decouples 5,000+ app container threads from PostgreSQL's connection limit by multiplexing over 50 persistent connections in transaction pooling mode. 
              Prevents <code className="text-[#C5A880]">FATAL: remaining slots reserved</code>.
            </p>
          </div>

          {/* Tier 3 */}
          <div className="p-5 rounded-2xl bg-[#2A2723] border border-[#3E3A34] space-y-2">
            <div className="flex items-center justify-between text-[#C5A880] font-bold">
              <span>TIER 3: Redis Distributed Semaphore</span>
              <span className="font-mono text-[10px]">In-Memory Stock Locks</span>
            </div>
            <p className="text-[#B8B0A4] leading-relaxed">
              Replaces slow PostgreSQL row-locks (<code className="text-[#C5A880]">SELECT ... FOR UPDATE</code>) with Redis atomic Lua scripts (<code className="text-[#C5A880]">DECRBY</code>). 
              Limits inventory reservations to 15-min TTL, dropping lock wait times from 12,000ms to 3ms.
            </p>
          </div>

          {/* Tier 4 */}
          <div className="p-5 rounded-2xl bg-[#2A2723] border border-[#3E3A34] space-y-2">
            <div className="flex items-center justify-between text-[#C5A880] font-bold">
              <span>TIER 4: Asynchronous Queue Checkout</span>
              <span className="font-mono text-[10px]">AWS SQS / Kafka Workers</span>
            </div>
            <p className="text-[#B8B0A4] leading-relaxed">
              Pushes incoming checkout requests directly to durable SQS queues. Dedicated worker pools ingest payments via Stripe with rate-limit backoff, ensuring 0 dropped orders even during severe traffic bursts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
