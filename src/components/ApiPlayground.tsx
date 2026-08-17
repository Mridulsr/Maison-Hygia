import React, { useState } from 'react';
import { Terminal, Play, Copy, Check, Sparkles, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { API_DOCS, EndpointDoc } from '../data/apiDocs';

export const ApiPlayground: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<EndpointDoc>(API_DOCS[0]);
  const [customPayload, setCustomPayload] = useState<string>(API_DOCS[0].samplePayload || '');
  const [queryParams, setQueryParams] = useState<string>('');
  const [responseJson, setResponseJson] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);

  const handleSelectEndpoint = (doc: EndpointDoc) => {
    setSelectedEndpoint(doc);
    setCustomPayload(doc.samplePayload || '');
    setQueryParams(
      doc.defaultParams
        ? '?' + new URLSearchParams(doc.defaultParams).toString()
        : ''
    );
    setResponseJson(null);
    setResponseStatus(null);
    setLatencyMs(null);
  };

  const handleExecute = async () => {
    setIsLoading(true);
    setResponseJson(null);

    const startTime = performance.now();
    const url = `${selectedEndpoint.path}${queryParams}`;

    try {
      let res: globalThis.Response;

      if (selectedEndpoint.method === 'GET') {
        res = await fetch(url);
      } else {
        res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: customPayload || '{}'
        });
      }

      const duration = Math.round(performance.now() - startTime);
      setLatencyMs(duration);
      setResponseStatus(res.status);

      const data = await res.json();
      setResponseJson(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setLatencyMs(Math.round(performance.now() - startTime));
      setResponseStatus(500);
      setResponseJson(JSON.stringify({ error: err.message || 'Request execution failed' }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const generateCurl = () => {
    const url = `${window.location.origin}${selectedEndpoint.path}${queryParams}`;
    if (selectedEndpoint.method === 'GET') {
      return `curl -X GET "${url}" \\
  -H "Accept: application/json"`;
    }
    return `curl -X POST "${url}" \\
  -H "Content-Type: application/json" \\
  -d '${customPayload.replace(/\n/g, '')}'`;
  };

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(generateCurl());
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#2E2B27] shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#C5A880] tracking-widest uppercase font-semibold">
          <Terminal className="w-4 h-4" />
          <span>Interactive Commerce API & GraphQL Explorer</span>
        </div>

        <h1 className="font-serif text-2xl sm:text-4xl text-[#FAF8F5] font-light">
          Real-Time API Testing Console
        </h1>

        <p className="text-xs sm:text-sm text-[#B8B0A4] max-w-3xl leading-relaxed">
          Execute live HTTP requests against the active Maison Hygia backend. 
          Test catalog filtering, instant search, stock reservation locks, idempotent checkout orders, and the GraphQL gateway.
        </p>
      </div>

      {/* Grid Layout: Sidebar of Endpoints + Live Query Runner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Endpoint Selector List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#7A7265] px-1 mb-2">
            Available Endpoints & Schemas
          </div>

          <div className="space-y-1.5">
            {API_DOCS.map(doc => {
              const isSelected = selectedEndpoint.id === doc.id;
              return (
                <button
                  key={doc.id}
                  onClick={() => handleSelectEndpoint(doc)}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-md ring-2 ring-[#C5A880]/30'
                      : 'bg-white text-[#5A5348] border-[#E7E2D8] hover:border-[#8C6D46] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          doc.method === 'GET'
                            ? isSelected ? 'bg-emerald-900 text-emerald-200' : 'bg-emerald-100 text-emerald-800'
                            : doc.method === 'POST'
                            ? isSelected ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'
                            : isSelected ? 'bg-purple-900 text-purple-200' : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {doc.method}
                      </span>
                      <span className="text-xs font-medium truncate">{doc.name}</span>
                    </div>
                    <p className={`text-[11px] font-mono truncate ${isSelected ? 'text-[#C5A880]' : 'text-[#8C8375]'}`}>
                      {doc.path}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Console */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl border border-[#E7E2D8] p-6 space-y-6 shadow-sm">
            {/* Endpoint Summary */}
            <div className="space-y-1 pb-4 border-b border-[#EFECE6]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8C6D46] uppercase">
                  {selectedEndpoint.category}
                </span>
                <button
                  onClick={handleCopyCurl}
                  className="flex items-center gap-1 text-xs text-[#5A5348] hover:text-[#1C1A17] cursor-pointer"
                >
                  {copiedCurl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCurl ? 'Copied cURL' : 'Copy cURL'}</span>
                </button>
              </div>

              <h3 className="font-serif text-xl font-medium text-[#1C1A17]">
                {selectedEndpoint.name}
              </h3>
              <p className="text-xs text-[#5A5348] leading-relaxed">
                {selectedEndpoint.description}
              </p>
            </div>

            {/* Request Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex-1 flex items-center bg-[#FAF8F5] border border-[#DFD9CE] rounded-2xl px-4 py-2 text-xs font-mono">
                <span
                  className={`font-bold mr-2 uppercase ${
                    selectedEndpoint.method === 'GET' ? 'text-emerald-700' : 'text-blue-700'
                  }`}
                >
                  {selectedEndpoint.method}
                </span>
                <span className="text-[#1C1A17] font-medium">{selectedEndpoint.path}</span>
                {selectedEndpoint.method === 'GET' && (
                  <input
                    type="text"
                    value={queryParams}
                    onChange={e => setQueryParams(e.target.value)}
                    placeholder="?query=..."
                    className="flex-1 ml-1 bg-transparent text-[#8C6D46] focus:outline-none placeholder-[#9E9587]"
                  />
                )}
              </div>

              <button
                onClick={handleExecute}
                disabled={isLoading}
                className="bg-[#1C1A17] hover:bg-[#38342E] text-[#FAF8F5] px-6 py-3 rounded-2xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Executing...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-[#FAF8F5]" />
                    <span>Execute Request</span>
                  </>
                )}
              </button>
            </div>

            {/* Request Body Payload (if POST/GraphQL) */}
            {selectedEndpoint.method !== 'GET' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[#7A7265]">
                  JSON Request Body (Editable):
                </label>
                <textarea
                  rows={6}
                  value={customPayload}
                  onChange={e => setCustomPayload(e.target.value)}
                  className="w-full bg-[#1C1A17] text-[#FAF8F5] font-mono text-xs p-4 rounded-2xl border border-[#2E2B27] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                />
              </div>
            )}

            {/* Response Viewer */}
            <div className="space-y-2 pt-2 border-t border-[#EFECE6]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7A7265]">
                  Live JSON Response Inspector:
                </span>
                {responseStatus && (
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="flex items-center gap-1 text-[#5A5348]">
                      <Clock className="w-3.5 h-3.5 text-[#8C6D46]" />
                      {latencyMs}ms
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold uppercase ${
                        responseStatus < 300
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      HTTP {responseStatus}
                    </span>
                  </div>
                )}
              </div>

              <pre className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] text-[#1C1A17] font-mono text-xs overflow-x-auto max-h-96 leading-relaxed">
                <code>
                  {responseJson || selectedEndpoint.expectedResponseExample}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
