import React, { useState } from "react";
import Logo from "./assets/logo.png";
//
const BiorealityTool = () => {
  const [events, setEvents] = useState([]);
  const [currentEvent, setCurrentEvent] = useState({
    year: new Date().getFullYear(),
    label: "",
    before: "compromised",
    during: "stressed",
    after: "compromised",
    systems: {},
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGraph, setShowGraph] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shared, setShared] = useState(false);
  const [lcBadge, setLcBadge] = useState(false);
  const [isLongCovid, setIsLongCovid] = useState(false);
  const [country, setCountry] = useState("");
  const [ageBand, setAgeBand] = useState("");
  const [gender, setGender] = useState("");
  const [copiedText, setCopiedText] = useState(false);
  const [submittedToLab, setSubmittedToLab] = useState(false);
  const [graphDataUrl, setGraphDataUrl] = useState(null);

  const [errors, setErrors] = useState({
    country: "",
    ageBand: "",
    gender: "",
    graph: "",
    submit: "",
  });

  const severityLevels = {
    optimal: 5,
    compromised: 4,
    stressed: 3,
    failing: 2,
    collapsed: 1,
  };

  const severityLabels = [
    "",
    "Collapsed",
    "Failing",
    "Stressed",
    "Compromised",
    "Optimal",
  ];

  const defaultSystems = {
    immune: "#22D3EE",
    energy: "#F472B6",
    neurological: "#A78BFA",
    vascular: "#4ADE80",
    endocrine: "#FB923C",
    gut: "#FBBF24",
    autonomic: "#34D399",
    chemical: "#F87171",
  };

  const [systemColors, setSystemColors] = useState(defaultSystems);
  const [customSystemName, setCustomSystemName] = useState("");

  const customColors = [
    "#60A5FA",
    "#C084FC",
    "#FB7185",
    "#2DD4BF",
    "#A3E635",
    "#FACC15",
  ];

  const countries = [
    { code: "AF", name: "Afghanistan", flag: "🇦🇫" },
    { code: "AL", name: "Albania", flag: "🇦🇱" },
    { code: "DZ", name: "Algeria", flag: "🇩🇿" },
    { code: "AR", name: "Argentina", flag: "🇦🇷" },
    { code: "AU", name: "Australia", flag: "🇦🇺" },
    { code: "AT", name: "Austria", flag: "🇦🇹" },
    { code: "BE", name: "Belgium", flag: "🇧🇪" },
    { code: "BR", name: "Brazil", flag: "🇧🇷" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "CL", name: "Chile", flag: "🇨🇱" },
    { code: "CN", name: "China", flag: "🇨🇳" },
    { code: "CO", name: "Colombia", flag: "🇨🇴" },
    { code: "HR", name: "Croatia", flag: "🇭🇷" },
    { code: "CZ", name: "Czech Republic", flag: "🇨🇿" },
    { code: "DK", name: "Denmark", flag: "🇩🇰" },
    { code: "EG", name: "Egypt", flag: "🇪🇬" },
    { code: "FI", name: "Finland", flag: "🇫🇮" },
    { code: "FR", name: "France", flag: "🇫🇷" },
    { code: "DE", name: "Germany", flag: "🇩🇪" },
    { code: "GH", name: "Ghana", flag: "🇬🇭" },
    { code: "GR", name: "Greece", flag: "🇬🇷" },
    { code: "HK", name: "Hong Kong", flag: "🇭🇰" },
    { code: "HU", name: "Hungary", flag: "🇭🇺" },
    { code: "IN", name: "India", flag: "🇮🇳" },
    { code: "ID", name: "Indonesia", flag: "🇮🇩" },
    { code: "IE", name: "Ireland", flag: "🇮🇪" },
    { code: "IL", name: "Israel", flag: "🇮🇱" },
    { code: "IT", name: "Italy", flag: "🇮🇹" },
    { code: "JP", name: "Japan", flag: "🇯🇵" },
    { code: "KE", name: "Kenya", flag: "🇰🇪" },
    { code: "MX", name: "Mexico", flag: "🇲🇽" },
    { code: "NL", name: "Netherlands", flag: "🇳🇱" },
    { code: "NZ", name: "New Zealand", flag: "🇳🇿" },
    { code: "NG", name: "Nigeria", flag: "🇳🇬" },
    { code: "NO", name: "Norway", flag: "🇳🇴" },
    { code: "PK", name: "Pakistan", flag: "🇵🇰" },
    { code: "PE", name: "Peru", flag: "🇵🇪" },
    { code: "PH", name: "Philippines", flag: "🇵🇭" },
    { code: "PL", name: "Poland", flag: "🇵🇱" },
    { code: "PT", name: "Portugal", flag: "🇵🇹" },
    { code: "RO", name: "Romania", flag: "🇷🇴" },
    { code: "RU", name: "Russia", flag: "🇷🇺" },
    { code: "SA", name: "Saudi Arabia", flag: "🇸🇦" },
    { code: "ZA", name: "South Africa", flag: "🇿🇦" },
    { code: "KR", name: "South Korea", flag: "🇰🇷" },
    { code: "ES", name: "Spain", flag: "🇪🇸" },
    { code: "SE", name: "Sweden", flag: "🇸🇪" },
    { code: "CH", name: "Switzerland", flag: "🇨🇭" },
    { code: "TW", name: "Taiwan", flag: "🇹🇼" },
    { code: "TH", name: "Thailand", flag: "🇹🇭" },
    { code: "TR", name: "Turkey", flag: "🇹🇷" },
    { code: "UA", name: "Ukraine", flag: "🇺🇦" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
    { code: "US", name: "United States", flag: "🇺🇸" },
    { code: "VN", name: "Vietnam", flag: "🇻🇳" },
    { code: "OTHER", name: "Other", flag: "🌍" },
  ];

  const ageBands = [
    "Under 18",
    "18–24",
    "25–34",
    "35–44",
    "45–54",
    "55–64",
    "65+",
    "Prefer not to say",
  ];

  const genderOptions = ["Male", "Female", "Non-binary", "Prefer not to say"];

  const shareText = `This is my biosystems journey. The early warnings started years ago.

The graph shows what words can't.

#mybioreality #protecthumanbiosystems

Map your own: laboflivedexperience.com/tool`;

  const selectedCountry = countries.find((c) => c.code === country);
  const selectedCountryFlag = selectedCountry?.flag || "";

  const addCustomSystem = () => {
    if (!customSystemName.trim()) return;

    const name = customSystemName.toLowerCase().trim();
    if (systemColors[name]) return;

    const usedColors = Object.values(systemColors);
    const availableColor =
      customColors.find((c) => !usedColors.includes(c)) || "#94A3B8";

    setSystemColors((prev) => ({ ...prev, [name]: availableColor }));
    setCustomSystemName("");
  };

  const addEvent = () => {
    if (!currentEvent.label) return;

    const newEvents = [...events, { ...currentEvent, id: Date.now() }].sort(
      (a, b) => a.year - b.year,
    );

    setEvents(newEvents);

    if (currentEvent.year >= 2020 && !lcBadge) {
      const wantsBadge = window.confirm(
        "Would you like to add the Long COVID awareness badge to your graph?",
      );
      if (wantsBadge) setLcBadge(true);
    }

    setCurrentEvent({
      year: new Date().getFullYear(),
      label: "",
      before: "compromised",
      during: "stressed",
      after: "compromised",
      systems: {},
    });
  };

  const removeEvent = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  const toggleSystem = (system) => {
    setCurrentEvent({
      ...currentEvent,
      systems: {
        ...currentEvent.systems,
        [system]: !currentEvent.systems[system],
      },
    });
  };

  const activeSystems = Object.keys(systemColors).filter((system) =>
    events.some((e) => e.systems[system]),
  );

  const validateLabFields = () => {
    const next = {
      country: "",
      ageBand: "",
      gender: "",
      graph: "",
      submit: "",
    };

    if (!country) next.country = "Country is required.";
    if (!ageBand) next.ageBand = "Age band is required.";
    if (!gender) next.gender = "Gender is required.";
    if (!graphDataUrl) next.graph = "Please download the graph first.";

    setErrors(next);

    return !next.country && !next.ageBand && !next.gender && !next.graph;
  };

  const handleSubmitToLab = async () => {
    setErrors((p) => ({ ...p, submit: "" }));

    const ok = validateLabFields();
    if (!ok) return;

    try {
      setIsSubmitting(true);

      const endpoint = import.meta.env.VITE_SHARE_ENDPOINT;
      if (!endpoint) {
        setErrors((p) => ({
          ...p,
          submit: "Missing VITE_SHARE_ENDPOINT in .env",
        }));
        return;
      }

      const png_base64 = graphDataUrl.split(",")[1];

      const payload = {
        long_covid_tagged: !!isLongCovid,
        country,
        age_band: ageBand,
        gender,
        events,
        png_base64,
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const out = await res.json().catch(() => ({}));

      if (!res.ok || !out?.success) {
        setErrors((p) => ({
          ...p,
          submit: out?.error || "Submission failed. Please try again.",
        }));
        return;
      }

      setSubmittedToLab(true);
      setShared(true);
    } catch (err) {
      console.error(err);
      setErrors((p) => ({
        ...p,
        submit: "Network error. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyShareText = () => {
    navigator.clipboard.writeText(shareText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const copyImageAndOpenInstagram = async () => {
    if (graphDataUrl) {
      try {
        const res = await fetch(graphDataUrl);
        const blob = await res.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
      } catch (e) {
        // clipboard write may fail in some browsers
      }
    }

    window.open("https://www.instagram.com/", "_blank");
  };

  const GraphSVG = ({ width = 800, height = 350 }) => {
    const padding = { top: 40, right: 40, bottom: 70, left: 80 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    const totalEvents = events.length;
    const totalSlots = Math.max(1, totalEvents + 1);

    const getX = (index) =>
      padding.left + ((index + 1) / totalSlots) * graphWidth;

    const getY = (level) =>
      padding.top + graphHeight - ((level - 1) / 4) * graphHeight;

    const clampX = (x) =>
      Math.max(padding.left, Math.min(padding.left + graphWidth, x));

    const clampY = (y) =>
      Math.max(padding.top, Math.min(padding.top + graphHeight, y));

    const generatePath = (pixelOffset) => {
      if (events.length === 0) return "";

      const leftX = padding.left;
      const rightX = padding.left + graphWidth;
      const slotW = graphWidth / totalSlots;

      const firstBeforeY = clampY(
        getY(severityLevels[events[0].before]) + pixelOffset,
      );

      const lastAfterY = clampY(
        getY(severityLevels[events[events.length - 1].after]) + pixelOffset,
      );

      const points = [];

      points.push({ x: leftX, y: firstBeforeY });

      events.forEach((e, i) => {
        const baseX = padding.left + ((i + 1) / totalSlots) * graphWidth;

        const prevX = padding.left + (i / totalSlots) * graphWidth;
        const nextX =
          i < totalEvents - 1
            ? padding.left + ((i + 2) / totalSlots) * graphWidth
            : null;

        const leftGap = (baseX - prevX) * 0.42;
        const rightGap = nextX !== null ? (nextX - baseX) * 0.42 : slotW;
        const eventWidth = Math.min(leftGap, rightGap, graphWidth * 0.1);

        const beforeX = clampX(baseX - eventWidth);
        const duringX = clampX(baseX);
        const afterX = clampX(baseX + eventWidth);

        points.push({
          x: beforeX,
          y: clampY(getY(severityLevels[e.before]) + pixelOffset),
        });
        points.push({
          x: duringX,
          y: clampY(getY(severityLevels[e.during]) + pixelOffset),
        });
        points.push({
          x: afterX,
          y: clampY(getY(severityLevels[e.after]) + pixelOffset),
        });
      });

      const presentX = clampX(
        padding.left + ((totalEvents + 1) / totalSlots) * graphWidth,
      );
      points.push({ x: presentX, y: lastAfterY });
      points.push({ x: rightX, y: lastAfterY });

      let path = `M ${points[0].x} ${points[0].y}`;

      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const cpX = p1.x + (p2.x - p1.x) * 0.5;
        path += ` C ${cpX} ${p1.y}, ${cpX} ${p2.y}, ${p2.x} ${p2.y}`;
      }

      return path;
    };

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
      >
        <defs>
          <clipPath id="graphClip">
            <rect
              x={padding.left}
              y={padding.top}
              width={graphWidth}
              height={graphHeight}
            />
          </clipPath>
        </defs>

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

        <g clipPath="url(#graphClip)">
          {activeSystems.map((system, si) => (
            <path
              key={system}
              d={generatePath((si - (activeSystems.length - 1) / 2) * 2)}
              fill="none"
              stroke={systemColors[system]}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </g>

        {events.length > 0 && (
          <text
            x={padding.left}
            y={height - padding.bottom + 20}
            fill="#4b5563"
            fontSize="10"
            textAnchor="middle"
          >
            Pre-event
          </text>
        )}

        {events.length > 0 && (
          <text
            x={padding.left + graphWidth}
            y={height - padding.bottom + 20}
            fill="#4b5563"
            fontSize="10"
            textAnchor="middle"
          >
            Present
          </text>
        )}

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
              {event.label.length > 12
                ? event.label.slice(0, 12) + "..."
                : event.label}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  const LCRibbon = ({ size = 50 }) => (
    <img
      src={Logo}
      alt="Long COVID Awareness Badge"
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "inline-block" }}
    />
  );

  const downloadGraph = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1200;
    const height = 630;

    canvas.width = width;
    canvas.height = height;

    // Background
    ctx.fillStyle = "#030712";
    ctx.fillRect(0, 0, width, height);

    // Title
    ctx.fillStyle = "#22D3EE";
    ctx.font = "bold 28px system-ui";
    ctx.textAlign = "left";
    ctx.fillText("N=1: HEALTH JOURNEY", 50, 50);

    // Top-right items layout
    const topRightY = 55;
    const badgeSize = 120;
    const badgeX = width - badgeSize - 40;
    const badgeY = 20;
    const flagX = lcBadge ? badgeX - 45 : width - 60;

    // Country flag
    if (selectedCountryFlag) {
      ctx.font = "32px system-ui";
      ctx.textAlign = "right";
      ctx.fillText(selectedCountryFlag, flagX, topRightY);
    }

    ctx.textAlign = "left";

    const padding = { top: 100, right: 60, bottom: 120, left: 140 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    const totalEvents = events.length;
    const totalSlots = Math.max(1, totalEvents + 1);

    const getX = (i) => padding.left + ((i + 1) / totalSlots) * graphWidth;

    const getY = (level) =>
      padding.top + graphHeight - ((level - 1) / 4) * graphHeight;

    // Grid
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = 1;
    ctx.font = "14px system-ui";

    for (let level = 1; level <= 5; level++) {
      const y = getY(level);
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();

      ctx.fillStyle = "#6b7280";
      ctx.textAlign = "right";
      ctx.fillText(severityLabels[level], padding.left - 15, y + 5);
    }

    ctx.textAlign = "left";

    const cClampX = (x) =>
      Math.max(padding.left, Math.min(padding.left + graphWidth, x));

    const cClampY = (y) =>
      Math.max(padding.top, Math.min(padding.top + graphHeight, y));

    // Clip chart lines
    ctx.save();
    ctx.beginPath();
    ctx.rect(padding.left, padding.top, graphWidth, graphHeight);
    ctx.clip();

    if (totalEvents > 0) {
      const slotW = graphWidth / totalSlots;
      const leftX = padding.left;
      const rightX = padding.left + graphWidth;

      activeSystems.forEach((system, si) => {
        const pixelOffset = (si - (activeSystems.length - 1) / 2) * 2;

        const firstBeforeY = cClampY(
          getY(severityLevels[events[0].before]) + pixelOffset,
        );

        const lastAfterY = cClampY(
          getY(severityLevels[events[totalEvents - 1].after]) + pixelOffset,
        );

        const points = [];

        points.push({ x: leftX, y: firstBeforeY });

        events.forEach((e, i) => {
          const baseX = padding.left + ((i + 1) / totalSlots) * graphWidth;

          const prevX = padding.left + (i / totalSlots) * graphWidth;
          const nextX =
            i < totalEvents - 1
              ? padding.left + ((i + 2) / totalSlots) * graphWidth
              : null;

          const leftGap = (baseX - prevX) * 0.42;
          const rightGap = nextX !== null ? (nextX - baseX) * 0.42 : slotW;
          const eventWidth = Math.min(leftGap, rightGap, graphWidth * 0.1);

          const beforeX = cClampX(baseX - eventWidth);
          const duringX = cClampX(baseX);
          const afterX = cClampX(baseX + eventWidth);

          points.push({
            x: beforeX,
            y: cClampY(getY(severityLevels[e.before]) + pixelOffset),
          });
          points.push({
            x: duringX,
            y: cClampY(getY(severityLevels[e.during]) + pixelOffset),
          });
          points.push({
            x: afterX,
            y: cClampY(getY(severityLevels[e.after]) + pixelOffset),
          });
        });

        const presentX = cClampX(
          padding.left + ((totalEvents + 1) / totalSlots) * graphWidth,
        );
        points.push({ x: presentX, y: lastAfterY });
        points.push({ x: rightX, y: lastAfterY });

        if (points.length < 2) return;

        ctx.strokeStyle = systemColors[system];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);

        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const cpX = p1.x + (p2.x - p1.x) * 0.5;
          ctx.bezierCurveTo(cpX, p1.y, cpX, p2.y, p2.x, p2.y);
        }

        ctx.stroke();
      });
    }

    ctx.restore();

    // X-axis labels
    ctx.fillStyle = "#9ca3af";
    ctx.font = "12px system-ui";
    ctx.textAlign = "center";

    events.forEach((event, i) => {
      ctx.fillText(
        event.year.toString(),
        getX(i),
        height - padding.bottom + 25,
      );
      ctx.fillStyle = "#6b7280";
      ctx.fillText(event.label, getX(i), height - padding.bottom + 45);
      ctx.fillStyle = "#9ca3af";
    });

    if (totalEvents > 0) {
      ctx.fillStyle = "#4b5563";
      ctx.font = "11px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(
        "Present",
        padding.left + graphWidth,
        height - padding.bottom + 25,
      );
    }

    // Legend
    let legendX = padding.left;
    activeSystems.forEach((system) => {
      ctx.fillStyle = systemColors[system];
      ctx.fillRect(legendX, height - 40, 20, 3);

      ctx.fillStyle = "#6b7280";
      ctx.textAlign = "left";
      ctx.fillText(
        system.charAt(0).toUpperCase() + system.slice(1),
        legendX + 25,
        height - 35,
      );

      legendX += 100;
    });

    // Footer
    ctx.fillStyle = "#4b5563";
    ctx.font = "11px system-ui";
    ctx.textAlign = "right";
    ctx.fillText("protecthumanbiosystems.world", width - 50, height - 15);

    const finalizeDownload = (finalCanvas) => {
      const dataUrl = finalCanvas.toDataURL("image/png");
      setGraphDataUrl(dataUrl);

      const link = document.createElement("a");
      link.download = "my-bioreality-journey.png";
      link.href = dataUrl;
      link.click();

      setShowShareDialog(true);
    };

    if (lcBadge) {
      const badgeImg = new Image();
      badgeImg.onload = () => {
        ctx.drawImage(badgeImg, badgeX, badgeY, badgeSize, badgeSize);
        finalizeDownload(canvas);
      };
      badgeImg.onerror = () => finalizeDownload(canvas);
      badgeImg.src = Logo;
    } else {
      finalizeDownload(canvas);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-cyan-400 text-gray-900 px-3 py-1 font-bold text-lg">
              LAB OF LIVED EXPERIENCE
            </div>
            <span className="text-cyan-400 font-mono">#mybioreality</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-3">
            Map Your Biosystems Journey
          </h1>

          <p className="text-gray-300 text-sm md:text-base mb-3">
            We live in bodies that are systems.
          </p>

          <p className="text-gray-400 text-sm md:text-base">
            Map your complex health as interconnected systems - immune, energy,
            neurological, and more to see your unique pattern across years.
          </p>

          <p className="text-gray-500 text-sm mt-3">
            Most people add 3–7 events. Start wherever feels right to you.
          </p>
        </div>

        {!showGraph ? (
          <>
            {/* About your journey */}
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2 text-cyan-400">
                About your journey
              </h2>

              <p className="text-xs text-gray-400 mb-4">
                These details help us display your graph correctly and store the
                required information if you later choose to add it to campaign
                evidence.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      setErrors((p) => ({ ...p, country: "", submit: "" }));
                    }}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm"
                  >
                    <option value="">Select country...</option>
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.country}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">
                      Age band
                    </label>
                    <select
                      value={ageBand}
                      onChange={(e) => {
                        setAgeBand(e.target.value);
                        setErrors((p) => ({ ...p, ageBand: "", submit: "" }));
                      }}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm"
                    >
                      <option value="">Select...</option>
                      {ageBands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {errors.ageBand && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.ageBand}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => {
                        setGender(e.target.value);
                        setErrors((p) => ({ ...p, gender: "", submit: "" }));
                      }}
                      className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm"
                    >
                      <option value="">Select...</option>
                      {genderOptions.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    {errors.gender && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.gender}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-gray-800 rounded p-3">
                  <input
                    type="checkbox"
                    id="lcIdentifyTop"
                    checked={isLongCovid}
                    onChange={(e) => setIsLongCovid(e.target.checked)}
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                  />
                  <label
                    htmlFor="lcIdentifyTop"
                    className="text-sm text-gray-300 cursor-pointer"
                  >
                    I identify as Long COVID
                  </label>
                </div>
              </div>
            </div>

            {/* Add event form */}
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2 text-cyan-400">
                Add a health event
              </h2>

              <p className="text-xs text-gray-400 mb-4">
                Start with your{" "}
                <span className="text-gray-300 font-medium">earliest</span>{" "}
                event and work forwards in time — this gives the clearest
                picture. An event might be an infection (e.g EBV, COVID, flu) ·
                a diagnosis or attack (ME, POTS, MCAS) · a crash or relapse · a
                period of recovery · or another major stressor you suspect
                affected your health.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    min="1950"
                    max="2026"
                    value={currentEvent.year}
                    onChange={(e) =>
                      setCurrentEvent({
                        ...currentEvent,
                        year: parseInt(e.target.value),
                      })
                    }
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm text-gray-400 mb-1">
                    Event
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. EBV, COVID, Severe ME"
                    value={currentEvent.label}
                    onChange={(e) =>
                      setCurrentEvent({
                        ...currentEvent,
                        label: e.target.value,
                      })
                    }
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">
                  How did this event affect you?
                </label>

                <p className="text-xs text-gray-500 mb-2">
                  Before: going in · During: at worst · After: where you
                  stabilised
                </p>

                <div className="grid grid-cols-3 gap-3">
                  {["before", "during", "after"].map((phase) => (
                    <div key={phase}>
                      <label className="block text-xs text-gray-500 mb-1 capitalize">
                        {phase}
                      </label>
                      <select
                        value={currentEvent[phase]}
                        onChange={(e) =>
                          setCurrentEvent({
                            ...currentEvent,
                            [phase]: e.target.value,
                          })
                        }
                        className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-2 text-white text-sm"
                      >
                        {[
                          "optimal",
                          "compromised",
                          "stressed",
                          "failing",
                          "collapsed",
                        ].map((v) => (
                          <option key={v} value={v}>
                            {v.charAt(0).toUpperCase() + v.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">
                  Which systems became unstable?
                </label>

                <div className="flex flex-wrap gap-2 mb-3">
                  {Object.entries(systemColors).map(([system, color]) => (
                    <button
                      key={system}
                      onClick={() => toggleSystem(system)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        currentEvent.systems[system]
                          ? "text-gray-900"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                      }`}
                      style={
                        currentEvent.systems[system]
                          ? { backgroundColor: color }
                          : {}
                      }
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
                    onKeyDown={(e) => e.key === "Enter" && addCustomSystem()}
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

            {/* Timeline */}
            {events.length > 0 && (
              <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4 text-cyan-400">
                  Your Timeline
                </h2>

                <div className="space-y-3">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between bg-gray-800 rounded p-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white font-medium">
                            {event.year}
                          </span>
                          <span className="text-gray-400">—</span>
                          <span className="text-white">{event.label}</span>
                        </div>

                        <div className="text-xs text-gray-500 mt-1">
                          {event.before} → {event.during} → {event.after}
                        </div>

                        <div className="flex gap-1 mt-2 flex-wrap">
                          {Object.entries(event.systems)
                            .filter(([_, v]) => v)
                            .map(([system]) => (
                              <span
                                key={system}
                                className="text-xs px-2 py-0.5 rounded"
                                style={{
                                  backgroundColor: systemColors[system],
                                  color: "#111",
                                }}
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

                <div className="flex items-center gap-3 mt-4 p-3 bg-gray-800 rounded">
                  <input
                    type="checkbox"
                    id="lcBadgeToggle"
                    checked={lcBadge}
                    onChange={(e) => setLcBadge(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label
                    htmlFor="lcBadgeToggle"
                    className="text-sm text-gray-400 flex items-center gap-2"
                  >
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
            <div className="bg-gray-900 rounded-lg p-4 md:p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-lg font-semibold text-cyan-400">
                  N=1: HEALTH JOURNEY
                </h2>

                <div className="flex items-center gap-3">
                  {selectedCountryFlag && (
                    <span className="text-3xl leading-none">
                      {selectedCountryFlag}
                    </span>
                  )}
                  {lcBadge && <LCRibbon size={45} />}
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <GraphSVG width={800} height={350} />
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {activeSystems.map((system) => (
                  <div key={system} className="flex items-center gap-2">
                    <div
                      className="w-5 h-0.5"
                      style={{ backgroundColor: systemColors[system] }}
                    />
                    <span className="text-sm text-gray-400 capitalize">
                      {system}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <button
                onClick={() => setShowGraph(false)}
                className="flex-1 bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition"
              >
                ← Edit Events
              </button>

              <button
                onClick={downloadGraph}
                className="flex-1 bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition"
              >
                Download &amp; Share
              </button>
            </div>

            {submittedToLab && (
              <div className="mt-4 bg-green-900/30 border border-green-700 rounded-lg p-4 text-center">
                <p className="text-green-400 font-medium">
                  Your trajectory is now part of the collective evidence.
                </p>
                <p className="text-gray-400 text-sm mt-1">Thank you.</p>
              </div>
            )}
          </>
        )}

        {showShareDialog && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full max-h-screen overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold">Your graph is ready</h3>
                <button
                  onClick={() => setShowShareDialog(false)}
                  className="text-gray-500 hover:text-white text-xl leading-none"
                >
                  ✕
                </button>
              </div>

              <p className="text-gray-400 text-sm mb-6">
                Downloaded to your device. Share it on social or add it to the
                campaign evidence below.
              </p>

              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Share on social
              </h4>

              <div className="bg-gray-800 rounded p-3 mb-2">
                <p className="text-gray-300 text-xs whitespace-pre-line leading-relaxed">
                  {shareText}
                </p>
              </div>

              <button
                onClick={copyShareText}
                className="w-full bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition mb-3 text-sm"
              >
                {copiedText ? "✓ Caption copied!" : "Copy caption"}
              </button>

              <div className="grid grid-cols-2 gap-2 mb-1">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    shareText,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-center text-sm"
                >
                  X / Twitter
                </a>

                <a
                  href={`https://bsky.app/intent/compose?text=${encodeURIComponent(
                    shareText,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-center text-sm"
                >
                  Bluesky
                </a>

                <a
                  href="https://www.linkedin.com/sharing/share-offsite/?url=https://laboflivedexperience.com/tool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-center text-sm"
                >
                  LinkedIn
                </a>

                <button
                  onClick={copyImageAndOpenInstagram}
                  className="bg-gray-700 text-white font-semibold py-2 rounded hover:bg-gray-600 transition text-sm"
                >
                  Instagram →
                </button>
              </div>

              <p className="text-gray-600 text-xs mb-6">
                Instagram: image copied to clipboard — paste into your post.
              </p>

              <div className="border-t border-gray-700 mb-6" />

              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Add to campaign evidence
              </h4>

              <p className="text-gray-400 text-xs mb-4">
                Your anonymised graph joins others to show the collective
                pattern. No personal information stored — just the trajectory
                and systems affected.
              </p>

              <div className="bg-gray-800 rounded p-3 mb-4 text-sm text-gray-300 space-y-1">
                <p>
                  <span className="text-gray-500">Country:</span>{" "}
                  {selectedCountry
                    ? `${selectedCountry.flag} ${selectedCountry.name}`
                    : "—"}
                </p>
                <p>
                  <span className="text-gray-500">Age band:</span>{" "}
                  {ageBand || "—"}
                </p>
                <p>
                  <span className="text-gray-500">Gender:</span> {gender || "—"}
                </p>
                <p>
                  <span className="text-gray-500">Long COVID:</span>{" "}
                  {isLongCovid ? "Yes" : "No"}
                </p>
              </div>

              {errors.graph && (
                <p className="mb-2 text-xs text-red-400">{errors.graph}</p>
              )}

              {errors.submit && (
                <p className="mb-3 text-xs text-red-400">{errors.submit}</p>
              )}

              {submittedToLab ? (
                <div className="bg-green-900/30 border border-green-700 rounded p-3 text-center">
                  <p className="text-green-400 text-sm font-medium">
                    ✓ Added to the collective evidence
                  </p>
                  <p className="text-gray-500 text-xs mt-1">Thank you.</p>
                </div>
              ) : (
                <button
                  onClick={handleSubmitToLab}
                  disabled={isSubmitting}
                  className="w-full bg-cyan-400 text-gray-900 font-semibold py-2 rounded hover:bg-cyan-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Add to Lab OLE"}
                </button>
              )}

              <button
                onClick={() => setShowShareDialog(false)}
                className="w-full mt-4 bg-gray-800 text-gray-400 py-2 rounded hover:bg-gray-700 transition text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-gray-600 text-xs">
          <p>Part of the Human Biosystems Protection campaign</p>
          <p className="text-cyan-400">protecthumanbiosystems.world</p>
          <p className="mt-2">
            <a
              href="https://laboflivedexperience.com/gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition underline underline-offset-2"
            >
              See all community evidence →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BiorealityTool;
