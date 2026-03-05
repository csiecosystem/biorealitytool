import React, { useState } from 'react';

const BiorealityTool = () => {
  const [events, setEvents] = useState([]);
  const [currentEvent, setCurrentEvent] = useState({
    year: new Date().getFullYear(),
    label: '',
    before: 'compromised',
    during: 'stressed',
    after: 'compromised',
    systems: {}
  });
  const [showGraph, setShowGraph] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showDownloadDialog, setShowDownloadDialog] = useState(false);
  const [shared, setShared] = useState(false);
  const [lcBadge, setLcBadge] = useState(false);
  const [copied, setCopied] = useState(false);

  const severityLevels = {
    'optimal': 5,
    'compromised': 4,
    'stressed': 3,
    'failing': 2,
    'collapsed': 1
  };

  const severityLabels = ['', 'Collapsed', 'Failing', 'Stressed', 'Compromised', 'Optimal'];

  const defaultSystems = {
    immune: '#22D3EE',
    energy: '#F472B6',
    neurological: '#A78BFA',
    vascular: '#4ADE80',
    endocrine: '#FB923C',
    gut: '#FBBF24',
    autonomic: '#34D399',
    chemical: '#F87171'
  };

  const [systemColors, setSystemColors] = useState(defaultSystems);
  const [customSystemName, setCustomSystemName] = useState('');
  const customColors = ['#60A5FA', '#C084FC', '#FB7185', '#2DD4BF', '#A3E635', '#FACC15'];

  const systemOffsets = {
    immune: 0,
    energy: 0.12,
    neurological: 0.24,
    vascular: 0.36,
    endocrine: 0.48,
    gut: 0.60,
    autonomic: 0.72,
    chemical: 0.84
  };

  const shareText = `This is my biosystems journey. The early warnings started years ago.

The graph shows what words can't.

#mybioreality #protecthumanbiosystems

Map your own: labole.org/bioreality`;

  const addCustomSystem = () => {
    if (!customSystemName.trim()) return;
    const name = customSystemName.toLowerCase().trim();
    if (systemColors[name]) return;
    
    const usedColors = Object.values(systemColors);
    const availableColor = customColors.find(c => !usedColors.includes(c)) || '#94A3B8';
    
    setSystemColors(prev => ({ ...prev, [name]: availableColor }));
    setCustomSystemName('');
  };

  const addEvent = () => {
    if (!currentEvent.label) return;
    
    const newEvents = [...events, { ...currentEvent, id: Date.now() }]
      .sort((a, b) => a.year - b.year);
    setEvents(newEvents);
    
    if (currentEvent.year >= 2020 && !lcBadge) {
      const wantsBadge = window.confirm('Would you like to add the Long COVID awareness badge to your graph?');
      if (wantsBadge) setLcBadge(true);
    }
    
    setCurrentEvent({
      year: new Date().getFullYear(),
      label: '',
      before: 'compromised',
      during: 'stressed',
      after: 'compromised',
      systems: {}
    });
  };

  const removeEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const toggleSystem = (system) => {
    setCurrentEvent({
      ...currentEvent,
      systems: { ...currentEvent.systems, [system]: !currentEvent.systems[system] }
    });
  };

  const getSystemOffset = (system) => {
    if (systemOffsets[system] !== undefined) return systemOffsets[system];
    const keys = Object.keys(systemColors);
    const index = keys.indexOf(system);
    return index * 0.12;
  };

  const handleShare = () => {
    setShared(true);
    setShowShareDialog(false);
  };

  const copyShareText = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get active systems from events
  const activeSystems = Object.keys(systemColors).filter(system => 
    events.some(e => e.systems[system])
  );

  // SVG Graph Component
  const GraphSVG = ({ width = 800, height = 350 }) => {
    const padding = { top: 40, right: 40, bottom: 70, left: 100 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;
    
    const getX = (index) => padding.left + (index / Math.max(events.length - 1, 1)) * graphWidth;
    const getY = (level) => padding.top + graphHeight - ((level - 1) / 4) * graphHeight;
    
    const generatePath = (systemOffset) => {
      if (events.length === 0) return '';
      
      // Build points: for each event we have before, during, after
      const points = [];
      
      events.forEach((e, i) => {
        const baseX = padding.left + (i / Math.max(events.length - 1, 1)) * graphWidth;
        const eventWidth = graphWidth / Math.max(events.length - 1, 1) * 0.3;
        
        points.push({
          x: baseX - eventWidth,
          y: getY(severityLevels[e.before] + systemOffset)
        });
        points.push({
          x: baseX,
          y: getY(severityLevels[e.during] + systemOffset)
        });
        points.push({
          x: baseX + eventWidth,
          y: getY(severityLevels[e.after] + systemOffset)
        });
      });
      
      if (points.length === 0) return '';
      
      // Start from left edge at first "before" level
      let path = `M ${padding.left} ${points[0].y}`;
      
      // Draw smooth curves through all points
      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const cpX = p1.x + (p2.x - p1.x) * 0.5;
        path += ` C ${cpX} ${p1.y}, ${cpX} ${p2.y}, ${p2.x} ${p2.y}`;
      }
      
      // Extend to right edge
      path += ` L ${width - padding.right} ${points[points.length - 1].y}`;
      
      return path;
    };

    return (
      <svg width={width} height={height} className="w-full h-auto">
        {/* Grid lines */}
        {[1, 2, 3, 4, 5].map((level) => (
          <g key={level}>
            <line
              x1={padding.left}
              y1={getY(level)}
              x2={width - padding.right}
              y2={getY(level)}
              stroke="#1f2937"
              strokeWidth="1"
            />
            <text
              x={padding.left - 10}
              y={getY(level) + 4}
              fill="#6b7280"
              fontSize="11"
              textAnchor="end"
            >
              {severityLabels[level]}
            </text>
          </g>
        ))}
        
        {/* System lines */}
        {activeSystems.map((system) => (
          <path
            key={system}
            d={generatePath(getSystemOffset(system))}
            fill="none"
            stroke={systemColors[system]}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
        
        {/* Event labels */}
        {events.map((event, i) => (
          <g key={event.id}>
            <text
              x={getX(i)}
              y={height - padding.bottom + 20}
              fill="#9ca3af"
              fontSize="11"
              textAnchor="middle"
            >
              {event.year}
            </text>
            <text
              x={getX(i)}
              y={height - padding.bottom + 36}
              fill="#6b7280"
              fontSize="10"
              textAnchor="middle"
            >
              {event.label.length > 12 ? event.label.slice(0, 12) + '...' : event.label}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  // Actual LC Ribbon from the logo - teal and grey with black top
  const LCRibbon = ({ size = 50 }) => (
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" className="inline-block">
      {/* Grey ribbon - left side */}
      <path 
        d="M50 10 
           C 25 10, 15 30, 25 55 
           L 15 130 
           L 35 105 
           L 50 130
           L 40 55
           C 35 35, 40 20, 50 15 Z" 
        fill="#9CA3AF"
        stroke="#888"
        strokeWidth="1"
      />
      {/* Teal ribbon - right side */}
      <path 
        d="M50 10 
           C 75 10, 85 30, 75 55 
           L 85 130 
           L 65 105 
           L 50 130
           L 60 55
           C 65 35, 60 20, 50 15 Z" 
        fill="#0D9488"
        stroke="#0B7C72"
        strokeWidth="1"
      />
      {/* Black band at top */}
      <ellipse cx="50" cy="10" rx="22" ry="8" fill="#000000"/>
      {/* LONG COVID text */}
      <text x="24" y="65" fill="#374151" fontSize="10" fontWeight="bold" transform="rotate(-25, 30, 60)">LONG</text>
      <text x="20" y="90" fill="#374151" fontSize="10" fontWeight="bold" transform="rotate(-25, 28, 85)">COVID</text>
    </svg>
  );

  const downloadGraph = () => {
    // Create canvas and draw the graph
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const width = 1200;
    const height = 630;
    
    canvas.width = width;
    canvas.height = height;
    
    // Background
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, width, height);
    
    // Title
    ctx.fillStyle = '#22D3EE';
    ctx.font = 'bold 28px system-ui';
    ctx.fillText('N=1: HEALTH JOURNEY', 50, 50);
    
    // Draw graph
    const padding = { top: 100, right: 60, bottom: 120, left: 140 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;
    
    const getX = (index) => padding.left + (index / Math.max(events.length - 1, 1)) * graphWidth;
    const getY = (level) => padding.top + graphHeight - ((level - 1) / 4) * graphHeight;
    
    // Grid lines
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px system-ui';
    
    for (let level = 1; level <= 5; level++) {
      const y = getY(level);
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
      ctx.fillText(severityLabels[level], padding.left - 15, y + 5);
      ctx.textAlign = 'right';
    }
    ctx.textAlign = 'left';
    
    // Draw system lines with before/during/after
    activeSystems.forEach(system => {
      const offset = getSystemOffset(system);
      
      // Build points for each event
      const points = [];
      events.forEach((e, i) => {
        const baseX = padding.left + (i / Math.max(events.length - 1, 1)) * graphWidth;
        const eventWidth = graphWidth / Math.max(events.length - 1, 1) * 0.3;
        
        points.push({
          x: baseX - eventWidth,
          y: getY(severityLevels[e.before] + offset)
        });
        points.push({
          x: baseX,
          y: getY(severityLevels[e.during] + offset)
        });
        points.push({
          x: baseX + eventWidth,
          y: getY(severityLevels[e.after] + offset)
        });
      });
      
      if (points.length > 0) {
        ctx.strokeStyle = systemColors[system];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(padding.left, points[0].y);
        
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const cpX = p1.x + (p2.x - p1.x) * 0.5;
          ctx.bezierCurveTo(cpX, p1.y, cpX, p2.y, p2.x, p2.y);
        }
        
        ctx.lineTo(width - padding.right, points[points.length - 1].y);
        ctx.stroke();
      }
    });
    
    // Event labels
    ctx.fillStyle = '#9ca3af';
    ctx.font = '12px system-ui';
    ctx.textAlign = 'center';
    events.forEach((event, i) => {
      ctx.fillText(event.year.toString(), getX(i), height - padding.bottom + 25);
      ctx.fillStyle = '#6b7280';
      ctx.fillText(event.label, getX(i), height - padding.bottom + 45);
      ctx.fillStyle = '#9ca3af';
    });
    
    // Legend
    let legendX = padding.left;
    ctx.font = '12px system-ui';
    activeSystems.forEach(system => {
      ctx.fillStyle = systemColors[system];
      ctx.fillRect(legendX, height - 40, 20, 3);
      ctx.fillStyle = '#6b7280';
      ctx.textAlign = 'left';
      ctx.fillText(system.charAt(0).toUpperCase() + system.slice(1), legendX + 25, height - 35);
      legendX += 100;
    });
    
    // Footer
    ctx.fillStyle = '#4b5563';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText('protecthumanbiosystems.world', width - 50, height - 15);
    
    // Download
    const link = document.createElement('a');
    link.download = 'my-bioreality-journey.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    setShowDownloadDialog(true);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-cyan-400 text-gray-900 px-3 py-1 font-bold text-lg">
              LAB OLE
            </div>
            <span className="text-cyan-400 font-mono">#mybioreality</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3">Map Your Biosystems Journey</h1>
          <p className="text-gray-400 text-sm md:text-base">
            For the first time, see your whole health journey in one place. Map when your body's early warnings started - and how your systems destabilised over time.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            This isn't a diagnosis. It's your story, finally making sense.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            No account needed. The graph speaks for you.
          </p>
        </div>

        {!showGraph ? (
          <>
            {/* Event Input Form */}
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2 text-cyan-400">Add a moment in your journey</h2>
              <p className="text-xs text-gray-500 mb-4">Infections, diagnoses, crashes, recovery attempts - when did your early warnings start?</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Year</label>
                  <input
                    type="number"
                    min="1950"
                    max="2026"
                    value={currentEvent.year}
                    onChange={(e) => setCurrentEvent({ ...currentEvent, year: parseInt(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm text-gray-400 mb-1">Event</label>
                  <input
                    type="text"
                    placeholder="e.g. EBV, COVID, Severe ME"
                    value={currentEvent.label}
                    onChange={(e) => setCurrentEvent({ ...currentEvent, label: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Before</label>
                  <select
                    value={currentEvent.before}
                    onChange={(e) => setCurrentEvent({ ...currentEvent, before: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm"
                  >
                    <option value="optimal">Optimal</option>
                    <option value="compromised">Compromised</option>
                    <option value="stressed">Stressed</option>
                    <option value="failing">Failing</option>
                    <option value="collapsed">Collapsed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">During</label>
                  <select
                    value={currentEvent.during}
                    onChange={(e) => setCurrentEvent({ ...currentEvent, during: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm"
                  >
                    <option value="optimal">Optimal</option>
                    <option value="compromised">Compromised</option>
                    <option value="stressed">Stressed</option>
                    <option value="failing">Failing</option>
                    <option value="collapsed">Collapsed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">After</label>
                  <select
                    value={currentEvent.after}
                    onChange={(e) => setCurrentEvent({ ...currentEvent, after: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm"
                  >
                    <option value="optimal">Optimal</option>
                    <option value="compromised">Compromised</option>
                    <option value="stressed">Stressed</option>
                    <option value="failing">Failing</option>
                    <option value="collapsed">Collapsed</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Which systems became unstable?</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {Object.entries(systemColors).map(([system, color]) => (
                    <button
                      key={system}
                      onClick={() => toggleSystem(system)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        currentEvent.systems[system]
                          ? 'text-gray-900'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                      style={currentEvent.systems[system] ? { backgroundColor: color } : {}}
                    >
                      {system.charAt(0).toUpperCase() + system.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add your own system..."
                    value={customSystemName}
                    onChange={(e) => setCustomSystemName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCustomSystem()}
                    className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-white text-sm"
                  />
                  <button
                    onClick={addCustomSystem}
                    disabled={!customSystemName.trim()}
                    className="px-3 py-1.5 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600 disabled:opacity-50"
                  >
                    + Add
                  </button>
                </div>
              </div>

              <button
                onClick={addEvent}
                disabled={!currentEvent.label}
                className="w-full bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Event
              </button>
            </div>

            {/* Event List */}
            {events.length > 0 && (
              <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4 text-cyan-400">Your Timeline</h2>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-center justify-between bg-gray-800 rounded p-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white font-medium">{event.year}</span>
                          <span className="text-gray-400">—</span>
                          <span className="text-white">{event.label}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {event.before} → {event.during} → {event.after}
                        </div>
                        <div className="flex gap-1 mt-2 flex-wrap">
                          {Object.entries(event.systems).filter(([_, v]) => v).map(([system]) => (
                            <span
                              key={system}
                              className="text-xs px-2 py-0.5 rounded"
                              style={{ backgroundColor: systemColors[system], color: '#111' }}
                            >
                              {system}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => removeEvent(event.id)}
                        className="text-gray-500 hover:text-red-400 transition ml-2"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                {/* LC Badge toggle */}
                <div className="flex items-center gap-3 mt-4 p-3 bg-gray-800 rounded">
                  <input
                    type="checkbox"
                    id="lcBadgeToggle"
                    checked={lcBadge}
                    onChange={(e) => setLcBadge(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="lcBadgeToggle" className="text-sm text-gray-400 flex items-center gap-2">
                    Add Long COVID Awareness badge
                  </label>
                  {lcBadge && <LCRibbon size={35} />}
                </div>
                
                <button
                  onClick={() => setShowGraph(true)}
                  className="w-full mt-4 bg-pink-500 text-white font-semibold py-2 rounded hover:bg-pink-400 transition"
                >
                  Generate Graph
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Graph View */}
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-cyan-400">N=1: HEALTH JOURNEY</h2>
                {lcBadge && <LCRibbon size={45} />}
              </div>
              
              <div className="w-full overflow-x-auto">
                <GraphSVG width={800} height={350} />
              </div>

              {/* Legend */}
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {activeSystems.map(system => (
                  <div key={system} className="flex items-center gap-2">
                    <div className="w-5 h-0.5" style={{ backgroundColor: systemColors[system] }} />
                    <span className="text-sm text-gray-400 capitalize">{system}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row gap-3">
              <button
                onClick={() => setShowGraph(false)}
                className="flex-1 bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition"
              >
                ← Edit Events
              </button>
              <button
                onClick={downloadGraph}
                className="flex-1 bg-pink-500 text-white font-semibold py-2 rounded hover:bg-pink-400 transition"
              >
                📥 Download PNG
              </button>
              <button
                onClick={() => setShowShareDialog(true)}
                disabled={shared}
                className="flex-1 bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition disabled:opacity-50"
              >
                {shared ? '✓ Shared to Lab OLE' : 'Share to Lab OLE'}
              </button>
            </div>

            {shared && (
              <div className="mt-4 bg-green-900/30 border border-green-700 rounded-lg p-4 text-center">
                <p className="text-green-400 font-medium">Your trajectory is now part of the collective evidence.</p>
                <p className="text-gray-400 text-sm mt-1">Thank you.</p>
              </div>
            )}
          </>
        )}

        {/* Share Dialog */}
        {showShareDialog && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-3">Add your journey to the collective</h3>
              <p className="text-gray-400 text-sm mb-4">
                Your graph joins others showing the same pattern - early warnings that went unheeded, systems that destabilised. Together, our trajectories become evidence.
              </p>
              <p className="text-gray-400 text-sm mb-4">
                No personal information stored. Just the pattern.
              </p>
              <p className="text-cyan-400 font-mono mb-6">#mybioreality</p>
              
              <div className="flex items-center gap-2 mb-6">
                <input
                  type="checkbox"
                  id="lcIdentify"
                  checked={lcBadge}
                  onChange={(e) => setLcBadge(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="lcIdentify" className="text-sm text-gray-400">
                  I identify as Long COVID
                </label>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowShareDialog(false)}
                  className="flex-1 bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition"
                >
                  Share
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Download Dialog */}
        {showDownloadDialog && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-3 text-green-400">✓ Graph Downloaded</h3>
              <p className="text-gray-400 text-sm mb-4">
                The graph shows what words can't. Share it - let your trajectory speak.
              </p>
              
              <div className="bg-gray-800 rounded p-3 mb-4">
                <p className="text-gray-300 text-sm whitespace-pre-line">{shareText}</p>
              </div>
              
              <button
                onClick={copyShareText}
                className="w-full bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition mb-3"
              >
                {copied ? '✓ Copied!' : 'Copy Share Text'}
              </button>
              
              <div className="flex gap-2 mb-4">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-center text-sm"
                >
                  Share on X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=https://protecthumanbiosystems.world`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-center text-sm"
                >
                  Share on LinkedIn
                </a>
              </div>
              
              <button
                onClick={() => setShowDownloadDialog(false)}
                className="w-full bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-xs">
          <p>Part of the Human Biosystems Protection campaign</p>
          <p className="text-cyan-400">protecthumanbiosystems.world</p>
        </div>
      </div>
    </div>
  );
};

export default BiorealityTool;
