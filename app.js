// --- CAMPUS BUILDINGS CONFIGURATION (SPCF - Main Campus) ---
const CAMPUS_BUILDINGS = [
  { id: 'aquatic-facility', name: 'Aquatic Facility', short: 'Aquatic Facility', pinX: 340, pinY: 112 },
  { id: 'gymnasium', name: 'Gymnasium', short: 'Gymnasium', pinX: 270, pinY: 190 },
  { id: 'mt-carmel', name: 'Mt. Carmel Building', short: 'Mt. Carmel Bldg', pinX: 210, pinY: 310 },
  { id: 'st-jude', name: 'St. Jude Building', short: 'St. Jude Bldg', pinX: 300, pinY: 315 },
  { id: 'canteen', name: 'Canteen', short: 'Canteen', pinX: 440, pinY: 315 },
  { id: 'activity-grounds', name: 'Student Activity Grounds', short: 'Activity Grounds', pinX: 365, pinY: 375 },
  { id: 'st-joseph', name: 'St. Joseph Building', short: 'St. Joseph Bldg', pinX: 575, pinY: 260 },
  { id: 'st-matthew', name: 'St. Matthew Building', short: 'St. Matthew Bldg', pinX: 585, pinY: 330 },
  { id: 'science-tech', name: 'Science & Technology Building', short: 'Science & Tech Bldg', pinX: 665, pinY: 165 },
  { id: 'mp-hall', name: 'MP Hall', short: 'MP Hall', pinX: 715, pinY: 300 },
  { id: 'it-building', name: 'I.T. Building', short: 'I.T. Building', pinX: 345, pinY: 495 }
];

const CATEGORIES = ['Identification Card', 'Wallet', 'Mobile Phone', 'Bag', 'Keys', 'School Supplies', 'Other'];
const STATUSES = ['Pending Verification', 'Active / Verified', 'Ready to Claim', 'Claimed / Returned', 'Archived'];

// --- APPLICATION STATE ---
const state = {
  route: 'gateway', // gateway | student-auth | admin-auth | student-portal | admin-portal
  studentTab: 'overview', // overview | report | browse | map | my-tickets | guide
  adminTab: 'overview', // overview | manage | map | guide
  currentUser: null,
  mapZoom: 1,
  mapFilter: 'All',
  mapSearch: '',
  selectedBuilding: null,
  previewReportId: null,
  users: [
    { id: 'STU-001', studentId: '2026-10042', name: 'Juan Dela Cruz', email: 'student@spcf.edu.ph', password: 'student123', role: 'student' },
    { id: 'ADM-001', studentId: 'ADMIN-SPCF', name: 'Campus Security Admin', email: 'admin', password: 'Admin123', role: 'admin' }
  ],
  reports: [
    { id: 'RPT-2026-001', type: 'Found', title: 'Tumbler', category: 'Other', description: 'Green stainless steel tumbler found near Gymnasium entrance.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'gymnasium', buildingName: 'Gymnasium', status: 'Active / Verified', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001', attachments: [] },
    { id: 'RPT-2026-002', type: 'Lost', title: 'Keys', category: 'Keys', description: 'Silver key set with blue SPCF keychain near Mt. Carmel.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'mt-carmel', buildingName: 'Mt. Carmel Building', status: 'Active / Verified', reporterName: 'Maria Santos', reporterId: 'STU-002', attachments: [] },
    { id: 'RPT-2026-003', type: 'Lost', title: 'Wallet', category: 'Wallet', description: 'Brown leather wallet misplaced at I.T. Building Lab 3.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'it-building', buildingName: 'I.T. Building', status: 'Active / Verified', reporterName: 'Kevin Reyes', reporterId: 'STU-003', attachments: [] },
    { id: 'RPT-2026-004', type: 'Lost', title: 'Phone', category: 'Mobile Phone', description: 'Black smartphone left on Student Activity Grounds bench.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'activity-grounds', buildingName: 'Student Activity Grounds', status: 'Active / Verified', reporterName: 'Sofia Lim', reporterId: 'STU-005', attachments: [] },
    { id: 'RPT-2026-005', type: 'Found', title: 'Earbuds', category: 'Other', description: 'White wireless earbuds found on Canteen table.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'canteen', buildingName: 'Canteen', status: 'Ready to Claim', reporterName: 'Paolo Mendoza', reporterId: 'STU-004', attachments: [] },
    { id: 'RPT-2026-006', type: 'Lost', title: 'ID Card', category: 'Identification Card', description: 'SPCF Student ID lost near St. Joseph Building stairs.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'st-joseph', buildingName: 'St. Joseph Building', status: 'Active / Verified', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001', attachments: [] },
    { id: 'RPT-2026-007', type: 'Lost', title: 'Backpack', category: 'Bag', description: 'Navy blue backpack left at St. Matthew Building.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'st-matthew', buildingName: 'St. Matthew Building', status: 'Pending Verification', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001', attachments: [] },
    { id: 'RPT-2026-008', type: 'Found', title: 'Calculator', category: 'School Supplies', description: 'Scientific calculator found in Science & Tech Lab.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'science-tech', buildingName: 'Science & Technology Building', status: 'Ready to Claim', reporterName: 'Clara Cruz', reporterId: 'STU-006', attachments: [] },
    { id: 'RPT-2026-009', type: 'Found', title: 'Jacket', category: 'Other', description: 'Navy zip-up jacket left inside MP Hall.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'mp-hall', buildingName: 'MP Hall', status: 'Active / Verified', reporterName: 'Marco Santos', reporterId: 'STU-007', attachments: [] }
  ]
};

// --- HELPERS ---
function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function getStatusBadgeClass(status) {
  if (status === 'Pending Verification') return 'badge-pending';
  if (status === 'Active / Verified') return 'badge-verified';
  if (status === 'Ready to Claim') return 'badge-ready';
  return 'badge-claimed';
}

function renderAttachments(attachments = []) {
  if (!attachments || !attachments.length) return '';
  return `
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.5rem;">
      ${attachments.map((att) =>
        att.type.startsWith('image/')
          ? `<a href="${att.dataUrl}" target="_blank" title="${att.name}">
               <img src="${att.dataUrl}" alt="${att.name}" style="width:58px;height:58px;object-fit:cover;border-radius:8px;border:1px solid #dfdce8;" />
             </a>`
          : `<a href="${att.dataUrl}" download="${att.name}" style="font-size:11px;padding:4px 8px;background:#f1eff6;border:1px solid #dfdce8;border-radius:8px;color:#29145f;font-weight:700;">
               📎 ${att.name}
             </a>`
      ).join('')}
    </div>
  `;
}

function getCalloutOffset(id) {
  const map = {
    gymnasium: { dx: -162, dy: -22 },
    'mt-carmel': { dx: -162, dy: -16 },
    'it-building': { dx: -162, dy: -18 },
    'activity-grounds': { dx: 18, dy: 12 },
    canteen: { dx: 18, dy: 6 },
    'st-joseph': { dx: 18, dy: -22 },
    'st-matthew': { dx: 18, dy: -14 },
    'science-tech': { dx: -162, dy: -22 },
    'mp-hall': { dx: 18, dy: -20 }
  };
  return map[id] || { dx: 16, dy: -20 };
}

// --- 2D CAMPUS MAP RENDERER ---
function renderCampusMap(isAdmin = false) {
  const visible = state.reports.filter((r) => {
    if (r.status === 'Archived' || r.status === 'Claimed / Returned') return false;
    if (!isAdmin && r.status === 'Pending Verification' && r.reporterId !== state.currentUser?.id) return false;
    if (state.mapFilter !== 'All' && r.buildingId !== state.mapFilter) return false;
    if (state.mapSearch && state.mapSearch.trim()) {
      const q = state.mapSearch.toLowerCase();
      return r.title.toLowerCase().includes(q) || r.buildingName.toLowerCase().includes(q);
    }
    return true;
  });

  const lostCount = visible.filter((r) => r.type === 'Lost' && r.status !== 'Pending Verification').length;
  const foundCount = visible.filter((r) => r.type === 'Found' && r.status !== 'Pending Verification').length;

  const pinsHtml = visible.map((r) => {
    const b = CAMPUS_BUILDINGS.find((x) => x.id === r.buildingId);
    if (!b) return '';
    const isPending = r.status === 'Pending Verification';
    const isLost = r.type === 'Lost';
    const color = isPending ? '#f59e0b' : isLost ? '#ef4444' : '#10b981';
    const label = isPending ? 'PENDING:' : isLost ? 'LOST:' : 'FOUND:';
    const textColor = isPending ? '#b45309' : isLost ? '#b91c1c' : '#047857';
    const off = getCalloutOffset(b.id);
    return `
      <g class="map-clickable" onclick="selectMapBuilding('${b.id}')">
        <circle cx="${b.pinX}" cy="${b.pinY}" r="13" fill="${color}" stroke="#fff" stroke-width="2.5"></circle>
        <text x="${b.pinX}" y="${b.pinY + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">${isPending ? '!' : isLost ? '⌕' : '✓'}</text>
        <g transform="translate(${b.pinX + off.dx}, ${b.pinY + off.dy})">
          <rect x="0" y="0" width="148" height="44" rx="8" fill="#fff" stroke="${color}" stroke-width="1.8"></rect>
          <text x="10" y="16" font-size="9.5" font-weight="800" fill="${textColor}">${label} <tspan fill="#29145f">${r.title}</tspan></text>
          <text x="10" y="28" font-size="8" font-weight="600" fill="#475569">@ ${b.short}</text>
          <text x="10" y="38" font-size="7.2" fill="#94a3b8">Reported: ${r.reportedAgo || '2 hrs ago'}</text>
        </g>
      </g>
    `;
  }).join('');

  return `
    <div class="map-wrapper">
      <div class="map-topbar">
        <span style="color:var(--purple);font-size:12px;font-weight:800;">SPCFound • 2D INTERACTIVE CAMPUS MAP</span>
        <div class="flex items-center gap-2" style="flex-wrap:wrap;">
          <input
            id="map-search-input"
            type="text"
            value="${state.mapSearch || ''}"
            oninput="setMapSearch(this.value)"
            placeholder="Search lost/found locations..."
            style="width:210px;padding:6px 10px;border-radius:8px;font-size:12px;"
          />
          <span class="badge badge-lost">● Lost (${lostCount})</span>
          <span class="badge badge-found">● Found (${foundCount})</span>
        </div>
      </div>
      <div class="map-viewport">
        <div class="map-legend">
          <div class="flex justify-between items-center" style="margin-bottom:6px;">
            <span><strong style="color:#ef4444;">●</strong> Lost Item</span>
            <button class="outline" style="padding:1px 7px;border-radius:4px;" onclick="adjustZoom(0.15)">+</button>
          </div>
          <div class="flex justify-between items-center" style="margin-bottom:6px;">
            <span><strong style="color:#10b981;">●</strong> Found Item</span>
            <button class="outline" style="padding:1px 7px;border-radius:4px;" onclick="adjustZoom(-0.15)">-</button>
          </div>
          <div class="flex justify-between items-center" style="margin-bottom:8px;">
            <span><strong style="color:#f59e0b;">●</strong> Pending</span>
            <button class="outline" style="padding:1px 7px;border-radius:4px;" onclick="resetMap()">Reset</button>
          </div>
          <select style="padding:4px;font-size:11px;" onchange="setMapFilter(this.value)">
            <option value="All">Filter by Building</option>
            ${CAMPUS_BUILDINGS.map((b) => `<option value="${b.id}" ${state.mapFilter === b.id ? 'selected' : ''}>${b.name}</option>`).join('')}
          </select>
        </div>
        <div style="transform: scale(${state.mapZoom}); transform-origin: center; transition: transform 0.2s;">
          <svg viewBox="0 0 1000 590" class="map-svg" role="img" aria-label="SPCF Main Campus 2D Isometric Map">
            <defs>
              <filter id="bldgShadow" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#020b1f" flood-opacity="0.55" />
              </filter>
            </defs>

            <!-- Campus Green Lawns -->
            <polygon points="160,340 200,245 310,240 485,180 510,95 620,105 645,175 745,210 815,155 820,275 700,295 645,355 505,405 425,400 285,375 180,350" fill="#65c400" opacity="0.92" filter="url(#bldgShadow)"></polygon>
            <polygon points="460,65 555,75 615,92 505,112 455,100" fill="#65c400" opacity="0.9"></polygon>
            <polygon points="618,168 790,152 805,272 652,292" fill="#65c400" opacity="0.9"></polygon>

            <!-- Large Gray Structures (North-East Block) -->
            <polygon points="480,102 580,90 595,218 498,230" fill="#4b5563" stroke="#374151" stroke-width="1" filter="url(#bldgShadow)"></polygon>
            <polygon points="585,90 638,85 650,175 597,180" fill="#4b5563" stroke="#374151" stroke-width="1" filter="url(#bldgShadow)"></polygon>
            <polygon points="690,162 738,155 752,252 705,258" fill="#4b5563" stroke="#374151" stroke-width="1"></polygon>
            <polygon points="735,382 818,370 822,405 740,418" fill="#4b5563"></polygon>

            <!-- Yellow Campus Walkways & Roads -->
            <path d="M 275,295 L 495,232" stroke="#f59e0b" stroke-width="8" fill="none" stroke-linecap="round"></path>
            <path d="M 415,392 L 620,342 L 685,395 L 708,478" stroke="#f59e0b" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M 555,275 L 570,350" stroke="#f59e0b" stroke-width="9" fill="none" stroke-linecap="round"></path>
            <path d="M 270,375 L 310,412" stroke="#fef08a" stroke-width="14" fill="none" stroke-linecap="round"></path>
            <path d="M 380,400 L 455,495" stroke="#fef08a" stroke-width="16" fill="none" stroke-linecap="round"></path>
            <path d="M 455,392 L 515,405" stroke="#fef08a" stroke-width="12" fill="none" stroke-linecap="round"></path>

            <!-- Left / North Blue Facilities -->
            <g class="map-clickable" onclick="selectMapBuilding('aquatic-facility')">
              <polygon points="295,62 395,88 355,152 255,125" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="328" y="112" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Aquatic Facility</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('gymnasium')">
              <polygon points="255,125 355,152 292,250 198,218" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="275" y="190" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Gymnasium</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('canteen-top')">
              <polygon points="415,65 462,75 452,102 405,92" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="434" y="88" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">Canteen</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('ilc')">
              <polygon points="365,125 460,108 485,185 390,210" fill="#bae6fd" stroke="#e0f2fe" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="425" y="168" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">International</text>
              <text x="425" y="180" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Language Camp</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('orchard-2')">
              <text x="348" y="230" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800">Orchard 2 &amp;</text>
              <text x="348" y="241" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800">Cold Kitchen</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('chapel')">
              <polygon points="222,238 278,242 272,275 215,270" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="248" y="261" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Chapel</text>
            </g>

            <!-- Dark Navy Main Buildings -->
            <g class="map-clickable" onclick="selectMapBuilding('mt-carmel')">
              <polygon points="175,322 260,268 276,292 192,348" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="225" y="312" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700" transform="rotate(-32 225 312)">Mt. Carmel Building</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('nursing-lab')">
              <polygon points="278,266 322,262 325,295 280,300" fill="#fef08a" stroke="#eab308" stroke-width="1"></polygon>
              <text x="301" y="279" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="700">Nursing</text>
              <text x="301" y="289" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="700">Skills Lab</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('st-jude')">
              <polygon points="275,320 330,285 342,304 288,338" fill="#171738" stroke="#312e81" stroke-width="1"></polygon>
              <text x="308" y="315" text-anchor="middle" fill="#ffffff" font-size="7.8" font-weight="700" transform="rotate(-32 308 315)">St. Jude Bldg</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('chm-orchard')">
              <polygon points="365,268 415,262 418,292 368,298" fill="#5eead4" stroke="#0d9488" stroke-width="1"></polygon>
              <text x="392" y="282" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="700">CHM</text>
              <text x="392" y="291" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="700">Orchard</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('canteen')">
              <polygon points="412,308 475,295 485,355 422,368" fill="#5eead4" stroke="#0d9488" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="448" y="335" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Canteen</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('lourdes')">
              <polygon points="355,305 395,298 400,328 360,335" fill="#fef08a" stroke="#ca8a04" stroke-width="1"></polygon>
              <text x="378" y="317" text-anchor="middle" fill="#0f172a" font-size="7.2" font-weight="700">Lourdes</text>
              <text x="378" y="325" text-anchor="middle" fill="#0f172a" font-size="7.2" font-weight="700">Bldg</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('activity-grounds')">
              <polygon points="285,342 385,332 415,390 295,382" fill="#65c400" stroke="#4d7c0f" stroke-width="1"></polygon>
              <text x="342" y="362" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800">Student Activity</text>
              <text x="342" y="373" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800">Grounds</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('st-joseph')">
              <polygon points="495,232 605,218 618,288 508,302" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="556" y="257" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">St. Joseph</text>
              <text x="556" y="272" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">Building</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('st-matthew')">
              <polygon points="558,300 612,292 622,350 568,358" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="588" y="325" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">St. Matthew</text>
              <text x="588" y="336" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Building</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('playground')">
              <text x="525" y="380" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Playground</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('aaron')">
              <polygon points="518,402 645,375 654,402 528,428" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="585" y="405" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" transform="rotate(-12 585 405)">Aaron Building</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('science-tech')">
              <polygon points="650,175 678,170 702,272 675,278" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="676" y="228" text-anchor="middle" fill="#ffffff" font-size="8.2" font-weight="700" transform="rotate(77 676 228)">Science &amp; Tech Bldg</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('mrf')">
              <rect x="705" y="258" width="28" height="14" rx="2" fill="#bef264"></rect>
              <text x="719" y="268" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="800">MRF</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('mp-hall')">
              <polygon points="660,295 732,282 742,328 670,340" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="701" y="315" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">MP Hall</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('carpentry')">
              <polygon points="738,280 802,270 806,298 742,308" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="772" y="294" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">Carpentry</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('barracks')">
              <polygon points="742,308 806,298 810,326 746,336" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="776" y="322" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">Barracks</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('bakery')">
              <polygon points="702,348 795,334 804,370 710,384" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="752" y="364" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Bakery</text>
            </g>

            <!-- Bottom-Left: Tennis Court, RVJ, St. Jeanne, I.T. Building, Sta. Isabel -->
            <g class="map-clickable" onclick="selectMapBuilding('tennis-court')">
              <polygon points="278,412 342,402 355,442 290,452" fill="#4cc9f0" stroke="#e0f2fe" stroke-width="1"></polygon>
              <text x="316" y="431" text-anchor="middle" fill="#0f172a" font-size="8.2" font-weight="700">Tennis Court</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('rvj')">
              <polygon points="285,455 345,445 352,475 292,485" fill="#171738" stroke="#312e81" stroke-width="1"></polygon>
              <text x="318" y="468" text-anchor="middle" fill="#ffffff" font-size="8" font-weight="700">RVJ Bldg</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('st-jeanne')">
              <polygon points="350,432 390,425 402,462 362,470" fill="#fef08a" stroke="#eab308" stroke-width="1"></polygon>
              <text x="376" y="451" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="700">St. Jeanne</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('it-building')">
              <polygon points="315,478 415,458 430,505 330,525" fill="#171738" stroke="#312e81" stroke-width="1" filter="url(#bldgShadow)"></polygon>
              <text x="372" y="495" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">I.T. Building</text>
            </g>

            <g class="map-clickable" onclick="selectMapBuilding('sta-isabel')">
              <polygon points="418,480 462,472 470,512 426,520" fill="#fef08a" stroke="#eab308" stroke-width="1"></polygon>
              <text x="444" y="498" text-anchor="middle" fill="#0f172a" font-size="7.2" font-weight="700">Sta. Isabel</text>
            </g>

            <!-- Mac Arthur Highway & Gates -->
            <polygon points="278,565 715,508 835,512 835,535 715,532 278,572" fill="#d6c7a9"></polygon>
            <text x="650" y="527" text-anchor="middle" fill="#292524" font-size="11" font-weight="800" letter-spacing="1">Mac Arthur Highway</text>

            <!-- Foot Bridge -->
            <rect x="454" y="518" width="24" height="52" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1"></rect>
            <text x="466" y="548" text-anchor="middle" fill="#fef3c7" font-size="7.5" font-weight="700" transform="rotate(-90 466 548)">Foot Bridge</text>

            <!-- Gate Labels -->
            <text x="405" y="542" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="800">Gate One</text>
            <text x="720" y="494" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="800">Gate Two</text>

            ${pinsHtml}
          </svg>
        </div>
      </div>
      ${renderBuildingModal(isAdmin)}
    </div>
  `;
}

// --- MAP ACTIONS (WITH FIXED SEARCH FOCUS) ---
function adjustZoom(delta) {
  state.mapZoom = Math.min(1.5, Math.max(0.85, Number((state.mapZoom + delta).toFixed(2))));
  render();
}
function resetMap() { state.mapZoom = 1; state.mapFilter = 'All'; state.mapSearch = ''; render(); }
function setMapSearch(val) {
  state.mapSearch = val;
  render();
  const input = document.getElementById('map-search-input');
  if (input) {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
}
function setMapFilter(val) { state.mapFilter = val; render(); }
function selectMapBuilding(id) {
  state.selectedBuilding = CAMPUS_BUILDINGS.find((b) => b.id === id) || { id, name: id, short: id };
  render();
}
function closeBuildingModal() { state.selectedBuilding = null; render(); }
function openAdminPreview(id) { state.previewReportId = id; render(); }
function closeAdminPreview() { state.previewReportId = null; render(); }

// --- MODALS ---
function renderAdminPreviewModal() {
  if (!state.previewReportId) return '';
  const r = state.reports.find((x) => x.id === state.previewReportId);
  if (!r) return '';

  const filesHtml = (r.attachments && r.attachments.length)
    ? r.attachments.map((att) =>
        att.type.startsWith('image/')
          ? `<div style="margin-bottom:10px;">
               <img src="${att.dataUrl}" alt="${att.name}" style="width:100%;max-height:340px;object-fit:contain;border-radius:10px;border:1px solid #dfdce8;background:#faf9fd;" />
               <p style="font-size:11px;color:var(--muted);margin-top:4px;">${att.name}</p>
             </div>`
          : `<a href="${att.dataUrl}" download="${att.name}" class="btn outline" style="width:100%;margin-bottom:6px;">📎 Download ${att.name}</a>`
      ).join('')
    : '<p style="font-size:12px;color:var(--muted);padding:16px;background:#faf9fd;border-radius:10px;text-align:center;">Walang naka-attach na image o file ang student sa ticket na ito.</p>';

  return `
    <div class="modal-backdrop" onclick="closeAdminPreview()">
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center" style="margin-bottom:12px;">
          <div>
            <h3 style="color:var(--purple);font-size:17px;">Proof / Attachment Verification</h3>
            <p style="font-size:11px;color:var(--muted);">${r.id} • Reported by: <strong>${r.reporterName}</strong></p>
          </div>
          <button class="btn outline" style="padding:4px 10px;" onclick="closeAdminPreview()">✕</button>
        </div>
        <div style="margin-bottom:10px;">
          <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
          <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
          <strong style="display:block;margin-top:6px;color:var(--purple);">${r.title}</strong>
          <p style="font-size:12px;color:var(--muted);margin-top:3px;">${r.description}</p>
        </div>
        <div style="max-height:360px;overflow-y:auto;">${filesHtml}</div>
        <div class="flex justify-end" style="margin-top:12px;">
          <button class="btn primary" onclick="closeAdminPreview()">Close</button>
        </div>
      </div>
    </div>
  `;
}

function renderBuildingModal(isAdmin = false) {
  if (!state.selectedBuilding) return '';
  const b = state.selectedBuilding;
  const items = state.reports.filter((r) => {
    if (r.buildingId !== b.id) return false;
    if (r.status === 'Archived' || r.status === 'Claimed / Returned') return false;
    if (!isAdmin && r.status === 'Pending Verification' && r.reporterId !== state.currentUser?.id) return false;
    return true;
  });

  return `
    <div class="modal-backdrop" onclick="closeBuildingModal()">
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center" style="margin-bottom:12px;">
          <h3 style="color:var(--purple);font-size:18px;">${b.name}</h3>
          <button class="btn outline" style="padding:4px 10px;" onclick="closeBuildingModal()">✕</button>
        </div>
        <div style="max-height:320px;overflow-y:auto;">
          ${items.length ? items.map((r) => `
            <div style="border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:8px;">
              <div class="flex justify-between items-center" style="margin-bottom:4px;">
                <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
                <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
              </div>
              <strong style="color:var(--purple);">${r.title}</strong>
              <p style="font-size:12px;color:var(--muted);margin:4px 0;">${r.description}</p>
              <p style="font-size:10px;color:var(--muted);">Reported by: ${r.reporterName} • ${r.date}</p>
              ${renderAttachments(r.attachments)}
            </div>
          `).join('') : '<p style="font-size:12px;color:var(--muted);">Walang active na lost or found items sa building na ito.</p>'}
        </div>
      </div>
    </div>
  `;
}

// --- NAVIGATION & AUTH ---
function go(route) { state.route = route; state.selectedBuilding = null; state.previewReportId = null; render(); window.scrollTo(0, 0); }
function logout() { state.currentUser = null; state.route = 'gateway'; showToast('Logged out securely.'); render(); }
function fillDemoStudent() {
  document.getElementById('login-email').value = 'student@spcf.edu.ph';
  document.getElementById('login-password').value = 'student123';
}
function handleLogin(e, role) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const user = state.users.find((u) => u.role === role && u.email === email && u.password === password);
  if (!user) { showToast('Invalid credentials. Please try again.'); return; }
  state.currentUser = user;
  state.route = role === 'admin' ? 'admin-portal' : 'student-portal';
  state.studentTab = 'overview';
  state.adminTab = 'overview';
  showToast(`Welcome to SPCFound, ${user.name}!`);
  render();
}
function handleTicketSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('t-title').value.trim();
  const type = document.getElementById('t-type').value;
  const category = document.getElementById('t-category').value;
  const buildingId = document.getElementById('t-building').value;
  const description = document.getElementById('t-desc').value.trim();
  const building = CAMPUS_BUILDINGS.find((b) => b.id === buildingId);
  const fileInput = document.getElementById('t-files');
  const files = fileInput ? Array.from(fileInput.files) : [];

  const saveReport = (attachments) => {
    state.reports.unshift({
      id: `RPT-2026-${String(state.reports.length + 1).padStart(3, '0')}`,
      type, title, category, description,
      date: new Date().toISOString().split('T')[0],
      reportedAgo: 'Just now',
      buildingId, buildingName: building ? building.name : 'Campus Area',
      status: 'Pending Verification',
      reporterName: state.currentUser.name,
      reporterId: state.currentUser.id,
      attachments
    });
    showToast('Ticket submitted! Awaiting Admin verification.');
    state.studentTab = 'my-tickets';
    render();
  };

  if (!files.length) { saveReport([]); return; }
  Promise.all(files.map((file) => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, type: file.type, dataUrl: reader.result });
    reader.readAsDataURL(file);
  }))).then(saveReport);
}
function deleteReport(id) { state.reports = state.reports.filter((r) => r.id !== id); showToast('Report deleted.'); render(); }
function updateReportStatus(id, newStatus) {
  const r = state.reports.find((x) => x.id === id);
  if (r) { r.status = newStatus; showToast(`Updated ${id} to ${newStatus}`); render(); }
}

// --- MAIN RENDER ---
function render() {
  const app = document.getElementById('app');

  if (state.route === 'gateway') {
    app.innerHTML = `
      <div class="topline"></div>
      <header class="site-header">
        <nav class="nav">
          <a href="#" class="brand" onclick="go('gateway');return false;">
            <img src="spcflogo.png" alt="SPCF Logo" style="width:44px;height:44px;object-fit:contain;border-radius:50%;background:#fff;padding:2px;" />
            <span>SPCFound<small>STUDENT LOST &amp; FOUND</small></span>
          </a>
          <div class="navlinks">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#about">About</a>
            <a href="#help">Help</a>
          </div>
        </nav>
      </header>
      <section class="hero">
        <div class="hero-inner">
          <div>
            <div class="eyebrow">Systems Plus College Foundation · Main Campus</div>
            <h1>Lost at SPCF.<br><span style="color:var(--gold);">Found with SPCFound.</span></h1>
            <p>A centralized and student-friendly platform for reporting, locating, and reclaiming misplaced belongings across the campus.</p>
            <div class="hero-actions">
              <button class="btn gold" onclick="go('student-auth')">Enter Student Portal →</button>
              <button class="btn outline" onclick="go('admin-auth')">Administrator Portal</button>
            </div>
          </div>
        </div>
      </section>
      <section class="section white" id="features">
        <div class="container">
          <div class="section-head"><div class="kicker">Platform features</div><h2>Everything you need, in one place.</h2></div>
          <div class="cards">
            <article class="card"><div class="ico">⌕</div><h3>Lost Items</h3><p>Browse reported missing belongings with descriptions, dates, and campus locations.</p></article>
            <article class="card"><div class="ico">◇</div><h3>Found Items</h3><p>Explore items turned in or reported found by members of the SPCF community.</p></article>
            <article class="card"><div class="ico">▤</div><h3>File a Ticket</h3><p>Submit a structured report with photo/file proof for quick Admin verification.</p></article>
            <article class="card"><div class="ico">⌖</div><h3>2D Interactive Map</h3><p>Explore SPCF Main Campus buildings and pinpoint where items were lost or found.</p></article>
          </div>
        </div>
      </section>
      <section class="section" id="how">
        <div class="container">
          <div class="section-head"><div class="kicker">Getting started</div><h2>How SPCFound works</h2></div>
          <div class="steps">
            <div class="step"><b>01 · Enter the portal</b><span>Sign in to the Student Portal with your student credentials.</span></div>
            <div class="step"><b>02 · Check the map</b><span>View Lost (Red) and Found (Green) markers per building.</span></div>
            <div class="step"><b>03 · File a ticket</b><span>Report your item and attach photos or files as proof.</span></div>
            <div class="step"><b>04 · Admin verification</b><span>Security Admin inspects your proof and verifies the listing.</span></div>
            <div class="step"><b>05 · Claim your item</b><span>Bring your SPCF ID once the status is Ready to Claim.</span></div>
          </div>
        </div>
      </section>
      <section class="section white" id="about">
        <div class="container about">
          <div>
            <div class="kicker">About SPCFound</div>
            <h2>Helping students reconnect with what matters.</h2>
            <p><strong>SPCFound</strong> is a web-based Lost and Found platform for Systems Plus College Foundation (SPCF) – Main Campus, designed to make locating and reclaiming belongings organized, transparent, and student-friendly.</p>
          </div>
          <div>
            <div class="statement"><h3>Our Mission</h3><p>To provide an accessible, reliable, and student-friendly digital platform that streamlines the reporting, identification, and recovery of lost belongings within SPCF Main Campus.</p></div>
            <div class="statement"><h3>Our Vision</h3><p>To establish a dependable digital Lost and Found system that fosters honesty, responsibility, and cooperation within the SPCF community.</p></div>
          </div>
        </div>
      </section>
      <section class="section" id="help">
        <div class="container">
          <div class="section-head"><div class="kicker">Student support</div><h2>Frequently asked questions</h2></div>
          <div class="panel faq">
            <details><summary>How do I report a lost or found item?</summary><p>Enter the Student Portal, open File a Ticket, fill in the details, and attach photos/files if available.</p></details>
            <details><summary>How do I claim an item?</summary><p>Coordinate with the Lost &amp; Found Office and bring your SPCF Student ID and proof of ownership once the status is Ready to Claim.</p></details>
          </div>
          <div class="callout">
            <div><h3>Have something to report?</h3><p>Help keep the SPCF community connected and accountable.</p></div>
            <button class="btn primary" onclick="go('student-auth')">Go to Student Portal →</button>
          </div>
        </div>
      </section>
      <footer>
        <div class="foot">
          <div><strong>SPCFound</strong><br><small>Lost at SPCF, Found with SPCFound.</small></div>
          <small>Systems Plus College Foundation · Main Campus</small>
        </div>
      </footer>
    `;
    return;
  }

  if (state.route === 'student-auth' || state.route === 'admin-auth') {
    const isAdmin = state.route === 'admin-auth';
    app.innerHTML = `
      <div class="topline"></div>
      <div class="login-view">
        <div class="login-card">
          <button class="btn outline" style="padding:6px 12px;margin-bottom:16px;" onclick="go('gateway')">← Back to Main</button>
          <div class="role-tabs">
            <button class="${!isAdmin ? 'active' : ''}" onclick="go('student-auth')">Student Portal</button>
            <button class="${isAdmin ? 'active' : ''}" onclick="go('admin-auth')">Administrator Portal</button>
          </div>
          <h2 style="font-size:24px;margin-bottom:4px;">${isAdmin ? 'Administrator Sign In' : 'Welcome, student.'}</h2>
          <p class="muted" style="font-size:12px;margin-bottom:18px;">${isAdmin ? 'Sign in to verify student proof attachments and manage reports.' : 'Sign in to browse reports, explore the map, and file tickets.'}</p>
          <form onsubmit="handleLogin(event, '${isAdmin ? 'admin' : 'student'}')">
            <div class="field">
              <label>${isAdmin ? 'Username' : 'Email'}</label>
              <input id="login-email" type="${isAdmin ? 'text' : 'email'}" required placeholder="${isAdmin ? 'Admin' : 'student@spcf.edu.ph'}" />
            </div>
            <div class="field">
              <label>Password</label>
              <input id="login-password" type="password" required placeholder="••••••••" />
            </div>
            <button type="submit" class="btn ${isAdmin ? 'gold' : 'primary'}" style="width:100%;margin-top:4px;">Sign In →</button>
          </form>
          ${!isAdmin ? `
            <div class="note flex justify-between items-center">
              <span>Demo: student@spcf.edu.ph / student123</span>
              <button class="btn gold" style="padding:4px 10px;" onclick="fillDemoStudent()">Fill</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    return;
  }

  if (state.route === 'student-portal') {
    const myTickets = state.reports.filter((r) => r.reporterId === state.currentUser.id);
    let content = '';

    if (state.studentTab === 'overview') {
      content = `
        <div class="pagehead">
          <div><h2>Hello, ${state.currentUser.name.split(' ')[0]}.</h2><p>Welcome to your SPCFound dashboard.</p></div>
          <button class="btn primary" onclick="state.studentTab='report';render();">＋ File a Ticket</button>
        </div>
        <div class="panel flex justify-between items-center" style="background:#f0ecfa;border-color:#d8cff0;flex-wrap:wrap;gap:10px;padding:12px 16px;">
          <span style="font-size:12px;color:var(--purple);"><strong>New here?</strong> Basahin ang mabilis na gabay kung paano gamitin ang Student Portal.</span>
          <button class="btn primary" style="padding:6px 12px;" onclick="state.studentTab='guide';render();">How to Use →</button>
        </div>
        <div class="stats">
          <div class="stat"><span>Active Lost</span><strong style="color:var(--red);">${state.reports.filter((r) => r.type === 'Lost').length}</strong></div>
          <div class="stat"><span>Found Items</span><strong style="color:var(--green);">${state.reports.filter((r) => r.type === 'Found').length}</strong></div>
          <div class="stat"><span>My Tickets</span><strong>${myTickets.length}</strong></div>
          <div class="stat"><span>Total Listings</span><strong>${state.reports.length}</strong></div>
        </div>
        ${renderCampusMap(false)}
      `;
    } else if (state.studentTab === 'report') {
      content = `
        <div class="pagehead"><div><h2>File a Ticket</h2><p>Submit item details and attach photos/files as proof.</p></div></div>
        <div class="panel" style="max-width:700px;">
          <form onsubmit="handleTicketSubmit(event)">
            <div class="formgrid">
              <div class="field"><label>Type</label><select id="t-type"><option>Lost</option><option>Found</option></select></div>
              <div class="field"><label>Category</label><select id="t-category">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></div>
              <div class="field"><label>Item Name *</label><input id="t-title" required placeholder="e.g., Blue Hydroflask" /></div>
              <div class="field"><label>Campus Building *</label><select id="t-building">${CAMPUS_BUILDINGS.map((b) => `<option value="${b.id}">${b.name}</option>`).join('')}</select></div>
              <div class="field full"><label>Description *</label><textarea id="t-desc" required placeholder="Color, brand, distinguishing marks..."></textarea></div>
              <div class="field full">
                <label>Attach Photos / Files (Optional)</label>
                <input id="t-files" type="file" multiple accept="image/*,.pdf,.doc,.docx,.txt" />
              </div>
            </div>
            <button type="submit" class="btn primary" style="width:100%;">Submit Report →</button>
          </form>
        </div>
      `;
    } else if (state.studentTab === 'browse') {
      content = `
        <div class="pagehead"><div><h2>Browse Items</h2><p>View all active lost and found reports.</p></div></div>
        <div class="grid-3">
          ${state.reports.filter((r) => r.status !== 'Archived').map((r) => `
            <div class="card">
              <div class="flex justify-between" style="margin-bottom:8px;">
                <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
                <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
              </div>
              <h3>${r.title}</h3>
              <p style="margin:6px 0;">${r.description}</p>
              <p style="font-size:11px;">${r.buildingName} • ${r.date}</p>
              ${renderAttachments(r.attachments)}
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.studentTab === 'map') {
      content = `<div class="pagehead"><div><h2>2D Interactive Campus Map</h2><p>Click a building or pin to inspect items.</p></div></div>${renderCampusMap(false)}`;
    } else if (state.studentTab === 'my-tickets') {
      content = `
        <div class="pagehead"><div><h2>My Tickets</h2><p>Track the status of your submitted reports.</p></div></div>
        ${myTickets.map((r) => `
          <div class="panel flex justify-between items-center" style="gap:12px;flex-wrap:wrap;">
            <div>
              <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
              <h3 style="margin-top:6px;">${r.title}</h3>
              <p style="font-size:12px;color:var(--muted);">${r.buildingName} • ${r.date}</p>
              ${renderAttachments(r.attachments)}
            </div>
            <button class="btn danger" onclick="deleteReport('${r.id}')">Delete</button>
          </div>
        `).join('') || '<div class="panel">No tickets submitted yet.</div>'}
      `;
    } else if (state.studentTab === 'guide') {
      content = `
        <div class="pagehead"><div><h2>Help &amp; Student Guide</h2><p>How to use SPCFound safely and effectively.</p></div></div>
        <div class="panel">
          <div class="grid-2">
            <div class="card"><h3>1. Dashboard &amp; Campus Map</h3><p>Tingnan ang Lost (Red) at Found (Green) markers sa 2D map. I-click ang building para makita ang listahan ng gamit doon.</p></div>
            <div class="card"><h3>2. File a Ticket</h3><p>Sa <strong>File a Ticket</strong>, ilagay ang detalye ng gamit at <strong>mag-attach ng picture/file</strong> para madaling ma-verify ng Admin.</p></div>
            <div class="card"><h3>3. Browse Items</h3><p>I-check ang <strong>Browse Items</strong> tab para makita ang lahat ng active lost and found listings sa buong campus.</p></div>
            <div class="card"><h3>4. Claiming</h3><p>Subaybayan ang iyong ticket sa <strong>My Tickets</strong>. Kapag <em>Ready to Claim</em> na, dalhin ang iyong SPCF Student ID sa Lost &amp; Found Office.</p></div>
          </div>
          <div class="note" style="background:var(--amber-light);color:#92400e;"><strong>Tip:</strong> Huwag maglagay ng passwords, home address, o sensitive info sa item descriptions.</div>
        </div>
      `;
    }

    app.innerHTML = `
      <div class="topline"></div>
      <div class="portalbar">
        <div class="portalbar-inner">
          <div><strong>SPCFound · Student Workspace</strong><small>Signed in as ${state.currentUser.name}</small></div>
          <button class="btn outline" onclick="logout()">Sign out</button>
        </div>
      </div>
      <div class="layout">
        <aside class="sidebar">
          <div class="side-label">Student workspace</div>
          ${[
            ['overview', '▦  Overview'],
            ['report', '▤  File a Ticket'],
            ['browse', '◇  Browse Items'],
            ['map', '⌖  Campus Map'],
            ['my-tickets', '▣  My Tickets'],
            ['guide', '?  Help & Guide']
          ].map(([id, label]) => `<button class="side-btn ${state.studentTab === id ? 'active' : ''}" onclick="state.studentTab='${id}';render();">${label}</button>`).join('')}
        </aside>
        <main class="workspace">${content}</main>
      </div>
    `;
    return;
  }

  if (state.route === 'admin-portal') {
    let adminContent = '';

    if (state.adminTab === 'overview') {
      adminContent = `
        <div class="pagehead"><div><h2>Administrator Dashboard</h2><p>Monitor reports and verify student proof attachments.</p></div></div>
        <div class="stats">
          <div class="stat"><span>Total Reports</span><strong>${state.reports.length}</strong></div>
          <div class="stat" style="background:var(--amber-light);"><span>Pending Verification</span><strong style="color:#b45309;">${state.reports.filter((r) => r.status === 'Pending Verification').length}</strong></div>
          <div class="stat"><span>Active Lost</span><strong style="color:var(--red);">${state.reports.filter((r) => r.type === 'Lost').length}</strong></div>
          <div class="stat"><span>Claimed / Returned</span><strong style="color:var(--green);">${state.reports.filter((r) => r.status === 'Claimed / Returned').length}</strong></div>
        </div>
        ${renderCampusMap(true)}
      `;
    } else if (state.adminTab === 'manage') {
      adminContent = `
        <div class="pagehead"><div><h2>Manage Reports</h2><p>Click <strong>View Proof</strong> to inspect student-uploaded images or files.</p></div></div>
        <div class="panel tablewrap">
          <table>
            <thead><tr><th>Item &amp; Proof</th><th>Type</th><th>Building</th><th>Reporter</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${state.reports.map((r) => `
                <tr>
                  <td>
                    <strong>${r.title}</strong><br><small class="muted">${r.id}</small>
                    ${renderAttachments(r.attachments)}
                  </td>
                  <td><span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span></td>
                  <td>${r.buildingName}</td>
                  <td>${r.reporterName}</td>
                  <td>
                    <select style="padding:6px 10px;min-width:155px;" onchange="updateReportStatus('${r.id}', this.value)">
                      ${STATUSES.map((s) => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                  </td>
                  <td style="white-space:nowrap;">
                    <button class="btn primary" style="padding:6px 10px;margin-right:4px;" onclick="openAdminPreview('${r.id}')">View Proof</button>
                    <button class="btn danger" style="padding:6px 10px;" onclick="deleteReport('${r.id}')">Delete</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (state.adminTab === 'map') {
      adminContent = `<div class="pagehead"><div><h2>Campus Map View</h2><p>All active and pending reports across campus.</p></div></div>${renderCampusMap(true)}`;
    } else {
      adminContent = `
        <div class="pagehead"><div><h2>Administrator Guide</h2><p>Recommended review workflow for SPCFound.</p></div></div>
        <div class="panel">
          <ol style="font-size:12px;color:var(--muted);padding-left:18px;line-height:1.9;">
            <li>Open <strong>Manage Reports</strong> and click <strong>View Proof</strong> to inspect student-uploaded images/files.</li>
            <li>Verify the reported item location and remove any inappropriate content.</li>
            <li>Change status from <em>Pending Verification</em> to <em>Active / Verified</em> or <em>Ready to Claim</em>.</li>
            <li>Require an SPCF Student ID and proof of ownership before releasing items.</li>
          </ol>
        </div>
      `;
    }

    app.innerHTML = `
      <div class="topline"></div>
      <div class="portalbar">
        <div class="portalbar-inner">
          <div><strong>SPCFound · Administrator Workspace</strong><small>Signed in as ${state.currentUser.name}</small></div>
          <button class="btn outline" onclick="logout()">Sign out</button>
        </div>
      </div>
      <div class="layout">
        <aside class="sidebar">
          <div class="side-label">Administration</div>
          ${[
            ['overview', '▦  Dashboard'],
            ['manage', '▤  Manage Reports'],
            ['map', '⌖  Campus Map View'],
            ['guide', '⚙  Admin Guide']
          ].map(([id, label]) => `<button class="side-btn ${state.adminTab === id ? 'active' : ''}" onclick="state.adminTab='${id}';render();">${label}</button>`).join('')}
        </aside>
        <main class="workspace">${adminContent}</main>
      </div>
      ${renderAdminPreviewModal()}
    `;
  }
}

window.onload = render;