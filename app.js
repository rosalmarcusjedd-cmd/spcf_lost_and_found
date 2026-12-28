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
  studentTab: 'dashboard', // dashboard | report | browse | map | my-tickets
  adminTab: 'overview', // overview | manage | map
  currentUser: null,
  mapZoom: 1,
  mapFilter: 'All',
  mapSearch: '',
  selectedBuilding: null,
  editingReportId: null,
  users: [
    { id: 'STU-001', studentId: '2026-10042', name: 'Juan Dela Cruz', email: 'student@spcf.edu.ph', password: 'student123', role: 'student', section: 'Grade 12 - STEM A' },
    { id: 'ADM-001', studentId: 'ADMIN-SPCF', name: 'Campus Security Admin', email: 'admin', password: 'Admin123', role: 'admin', section: 'Lost & Found Office' }
  ],
  reports: [
    { id: 'RPT-2026-001', type: 'Found', title: 'Tumbler', category: 'Other', description: 'Green stainless steel tumbler found near Gymnasium entrance.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'gymnasium', buildingName: 'Gymnasium', status: 'Active / Verified', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001' },
    { id: 'RPT-2026-002', type: 'Lost', title: 'Keys', category: 'Keys', description: 'Silver key set with blue SPCF keychain near Mt. Carmel.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'mt-carmel', buildingName: 'Mt. Carmel Building', status: 'Active / Verified', reporterName: 'Maria Santos', reporterId: 'STU-002' },
    { id: 'RPT-2026-003', type: 'Lost', title: 'Wallet', category: 'Wallet', description: 'Brown leather wallet misplaced at I.T. Building Lab 3.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'it-building', buildingName: 'I.T. Building', status: 'Active / Verified', reporterName: 'Kevin Reyes', reporterId: 'STU-003' },
    { id: 'RPT-2026-004', type: 'Lost', title: 'Phone', category: 'Mobile Phone', description: 'Black smartphone left on Student Activity Grounds bench.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'activity-grounds', buildingName: 'Student Activity Grounds', status: 'Active / Verified', reporterName: 'Sofia Lim', reporterId: 'STU-005' },
    { id: 'RPT-2026-005', type: 'Found', title: 'Earbuds', category: 'Other', description: 'White wireless earbuds found on Canteen table.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'canteen', buildingName: 'Canteen', status: 'Ready to Claim', reporterName: 'Paolo Mendoza', reporterId: 'STU-004' },
    { id: 'RPT-2026-006', type: 'Lost', title: 'ID Card', category: 'Identification Card', description: 'SPCF Student ID lost near St. Joseph Building stairs.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'st-joseph', buildingName: 'St. Joseph Building', status: 'Active / Verified', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001' },
    { id: 'RPT-2026-007', type: 'Lost', title: 'Backpack', category: 'Bag', description: 'Navy blue backpack left at St. Matthew Building.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'st-matthew', buildingName: 'St. Matthew Building', status: 'Pending Verification', reporterName: 'Juan Dela Cruz', reporterId: 'STU-001' },
    { id: 'RPT-2026-008', type: 'Found', title: 'Calculator', category: 'School Supplies', description: 'Scientific calculator found in Science & Tech Lab.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'science-tech', buildingName: 'Science & Technology Building', status: 'Ready to Claim', reporterName: 'Clara Cruz', reporterId: 'STU-006' },
    { id: 'RPT-2026-009', type: 'Found', title: 'Jacket', category: 'Other', description: 'Navy zip-up jacket left inside MP Hall.', date: '2026-12-27', reportedAgo: '2 hrs ago', buildingId: 'mp-hall', buildingName: 'MP Hall', status: 'Active / Verified', reporterName: 'Marco Santos', reporterId: 'STU-007' }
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
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;">
      ${attachments.map((att) =>
        att.type.startsWith('image/')
          ? `<a href="${att.dataUrl}" target="_blank" title="${att.name}">
               <img src="${att.dataUrl}" alt="${att.name}" style="width:64px;height:64px;object-fit:cover;border-radius:0.5rem;border:1px solid #cbd5e1;" />
             </a>`
          : `<a href="${att.dataUrl}" download="${att.name}" style="font-size:0.72rem;padding:0.25rem 0.6rem;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:0.5rem;color:#0f2557;text-decoration:none;font-weight:600;">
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
        <circle cx="${b.pinX}" cy="${b.pinY}" r="13" fill="${color}" stroke="#fff" stroke-width="2.5" filter="url(#bldgShadow)"></circle>
        <text x="${b.pinX}" y="${b.pinY + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">${isPending ? '!' : isLost ? '⌕' : '✓'}</text>
        <g transform="translate(${b.pinX + off.dx}, ${b.pinY + off.dy})">
          <rect x="0" y="0" width="148" height="44" rx="8" fill="#fff" stroke="${color}" stroke-width="1.8" filter="url(#bldgShadow)"></rect>
          <text x="10" y="16" font-size="9.5" font-weight="800" fill="${textColor}">${label} <tspan fill="#0f2557">${r.title}</tspan></text>
          <text x="10" y="28" font-size="8" font-weight="600" fill="#475569">@ ${b.short}</text>
          <text x="10" y="38" font-size="7.2" fill="#94a3b8">Reported: ${r.reportedAgo || '2 hrs ago'}</text>
        </g>
      </g>
    `;
  }).join('');

  return `
    <div class="map-wrapper">
      <div class="map-topbar" style="flex-direction:column;align-items:flex-start;gap:0.6rem;padding:0.75rem 1rem;">
        <div class="flex items-center gap-2">
          <span style="color:#0f2557;font-size:0.9rem;font-weight:800;letter-spacing:0.02em;">SYSTEMS PLUS COLLEGE FOUNDATION • DIGITAL LOST-AND-FOUND CAMPUS MAP</span>
        </div>
        <div class="flex items-center gap-2" style="flex-wrap:wrap;">
          <input
            type="text"
            value="${state.mapSearch || ''}"
            oninput="setMapSearch(this.value)"
            placeholder="Search lost/found locations..."
            style="width:210px;padding:0.35rem 0.75rem;border:1px solid #cbd5e1;border-radius:0.5rem;font-size:0.75rem;outline:none;"
          />
          <span class="badge badge-lost" style="padding:0.3rem 0.75rem;font-size:0.75rem;">● Lost Items (${lostCount})</span>
          <span class="badge badge-found" style="padding:0.3rem 0.75rem;font-size:0.75rem;">● Found Items (${foundCount})</span>
        </div>
      </div>
      <div class="map-viewport" style="background:radial-gradient(circle at 45% 45%, #0b4a91 0%, #072d61 55%, #041735 100%);">
        <div class="map-legend">
          <div class="flex justify-between items-center" style="margin-bottom:6px;">
            <span><strong style="color:#ef4444;">●</strong> Lost Item Marker</span>
            <button class="btn-outline" style="padding:1px 6px;border-radius:4px;" onclick="adjustZoom(0.15)">+</button>
          </div>
          <div class="flex justify-between items-center" style="margin-bottom:6px;">
            <span><strong style="color:#10b981;">●</strong> Found Item Marker</span>
            <button class="btn-outline" style="padding:1px 6px;border-radius:4px;" onclick="adjustZoom(-0.15)">-</button>
          </div>
          <div class="flex justify-between items-center" style="margin-bottom:8px;">
            <span><strong style="color:#f59e0b;">●</strong> Reported/Pending</span>
            <button class="btn-outline" style="padding:1px 6px;border-radius:4px;" onclick="resetMap()">Reset</button>
          </div>
          <select class="form-select" style="padding:4px;font-size:0.7rem;" onchange="setMapFilter(this.value)">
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

// --- MAP ACTIONS ---
function adjustZoom(delta) {
  state.mapZoom = Math.min(1.5, Math.max(0.85, Number((state.mapZoom + delta).toFixed(2))));
  render();
}
function resetMap() {
  state.mapZoom = 1;
  state.mapFilter = 'All';
  state.mapSearch = '';
  render();
}
function setMapSearch(val) {
  state.mapSearch = val;
  render();
}
function setMapFilter(val) {
  state.mapFilter = val;
  render();
}
function selectMapBuilding(id) {
  state.selectedBuilding = CAMPUS_BUILDINGS.find((b) => b.id === id) || {
    id,
    name: id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    short: id
  };
  render();
}

function closeBuildingModal() {
  state.selectedBuilding = null;
  render();
}

function openAdminPreview(id) {
  state.previewReportId = id;
  render();
}

function closeAdminPreview() {
  state.previewReportId = null;
  render();
}

function renderAdminPreviewModal() {
  if (!state.previewReportId) return '';
  const r = state.reports.find((x) => x.id === state.previewReportId);
  if (!r) return '';

  const filesHtml = (r.attachments && r.attachments.length)
    ? r.attachments.map((att) =>
        att.type.startsWith('image/')
          ? `<div style="margin-bottom:0.75rem;">
               <img src="${att.dataUrl}" alt="${att.name}" style="width:100%;max-height:360px;object-fit:contain;border-radius:0.75rem;border:1px solid #cbd5e1;background:#f8fafc;" />
               <p style="font-size:0.72rem;color:#64748b;margin-top:0.25rem;">${att.name}</p>
             </div>`
          : `<a href="${att.dataUrl}" download="${att.name}" class="btn btn-outline" style="width:100%;margin-bottom:0.5rem;font-size:0.8rem;">📎 Download ${att.name}</a>`
      ).join('')
    : '<p style="font-size:0.85rem;color:#64748b;padding:1rem;background:#f8fafc;border-radius:0.75rem;text-align:center;">Walang naka-attach na image o file ang student sa ticket na ito.</p>';

  return `
    <div class="modal-backdrop" onclick="closeAdminPreview()">
      <div class="modal-box" style="max-width:560px;" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <div>
            <h3 style="color:var(--navy);font-size:1.15rem;font-weight:800;">Proof / Attachment Verification</h3>
            <p style="font-size:0.75rem;color:#64748b;">${r.id} • Reported by: <strong>${r.reporterName}</strong></p>
          </div>
          <button class="btn-outline" style="padding:0.25rem 0.65rem;border-radius:0.5rem;" onclick="closeAdminPreview()">✕</button>
        </div>
        <div style="margin-bottom:0.75rem;">
          <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
          <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
          <strong style="display:block;margin-top:0.4rem;color:var(--navy);">${r.title}</strong>
          <p style="font-size:0.82rem;color:var(--slate-600);margin-top:0.2rem;">${r.description}</p>
        </div>
        <div style="max-height:380px;overflow-y:auto;">${filesHtml}</div>
        <div class="flex justify-end gap-2" style="margin-top:1rem;">
          <button class="btn btn-outline" onclick="closeAdminPreview()">Close</button>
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

  const itemsHtml = items.length
    ? items.map((r) => `
        <div style="border:1px solid #e2e8f0;border-radius:0.75rem;padding:0.75rem;margin-bottom:0.5rem;">
          <div class="flex justify-between items-center" style="margin-bottom:0.25rem;">
            <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
            <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
          </div>
          <strong style="color:var(--navy);font-size:0.9rem;">${r.title}</strong>
          <p style="font-size:0.78rem;color:var(--slate-600);margin:0.25rem 0;">${r.description}</p>
          <p style="font-size:0.7rem;color:var(--slate-500);">Reported by: ${r.reporterName} • ${r.date}</p>
        </div>
      `).join('')
    : '<p style="font-size:0.85rem;color:var(--slate-500);">Walang active na lost or found items sa building na ito.</p>';

  return `
    <div class="modal-backdrop" onclick="closeBuildingModal()">
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center" style="margin-bottom:1rem;">
          <h3 style="color:var(--navy);font-size:1.15rem;font-weight:800;">${b.name}</h3>
          <button class="btn-outline" style="padding:0.2rem 0.6rem;border-radius:0.5rem;" onclick="closeBuildingModal()">✕</button>
        </div>
        <div style="max-height:300px;overflow-y:auto;">${itemsHtml}</div>
      </div>
    </div>
  `;
}
// --- NAVIGATION & AUTH ACTIONS ---
function go(route) {
  state.route = route;
  state.selectedBuilding = null;
  render();
}
function logout() {
  state.currentUser = null;
  state.route = 'gateway';
  state.selectedBuilding = null;
  showToast('Logged out securely.');
  render();
}
function handleLogin(e, role) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const user = state.users.find((u) => u.role === role && u.email === email && u.password === password);
  if (!user) {
    showToast('Invalid credentials. Please try again.');
    return;
  }
  state.currentUser = user;
  state.route = role === 'admin' ? 'admin-portal' : 'student-portal';
  state.studentTab = 'dashboard';
  state.adminTab = 'overview';
  showToast(`Welcome, ${user.name}!`);
  render();
}
function fillDemo(role) {
  document.getElementById('login-email').value = role === 'admin' ? 'admin@spcf.edu.ph' : 'student@spcf.edu.ph';
  document.getElementById('login-password').value = role === 'admin' ? 'admin123' : 'student123';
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
      type,
      title,
      category,
      description,
      date: new Date().toISOString().split('T')[0],
      buildingId,
      buildingName: building ? building.name : 'Campus Area',
      status: 'Pending Verification',
      reporterName: state.currentUser.name,
      reporterId: state.currentUser.id,
      attachments
    });
    showToast('Ticket submitted! Awaiting Admin verification.');
    state.studentTab = 'my-tickets';
    render();
  };

  if (!files.length) {
    saveReport([]);
    return;
  }

  Promise.all(
    files.map((file) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, type: file.type, dataUrl: reader.result });
      reader.readAsDataURL(file);
    }))
  ).then(saveReport);
}

function deleteReport(id) {
  state.reports = state.reports.filter((r) => r.id !== id);
  showToast('Report deleted.');
  render();
}
function updateReportStatus(id, newStatus) {
  const report = state.reports.find((r) => r.id === id);
  if (report) {
    report.status = newStatus;
    showToast(`Updated ${id} to ${newStatus}`);
    render();
  }
}

// --- MAIN RENDER FUNCTION ---
function render() {
  const app = document.getElementById('app');

  if (state.route === 'gateway') {
    app.innerHTML = `
      <header class="header">
        <div class="container flex justify-between items-center">
          <div>
            <h1 style="color:var(--navy);font-size:1.1rem;font-weight:800;">Systems Plus College Foundation</h1>
            <p style="font-size:0.75rem;color:var(--slate-500);">Digital Lost-and-Found & Interactive 2D Campus Map</p>
          </div>
          <span class="badge badge-pending">Main Campus</span>
        </div>
      </header>
      <main class="container" style="padding:3.5rem 1rem;max-width:900px;">
        <div style="text-align:center;margin-bottom:2.5rem;">
          <h2 style="color:var(--navy);font-size:2rem;font-weight:800;">Lost Something on Campus?</h2>
          <p style="color:var(--slate-600);margin-top:0.5rem;">Choose your portal below to report, search, or manage misplaced student belongings.</p>
        </div>
        <div class="grid grid-2">
          <div class="card flex flex-col justify-between" style="gap:1.5rem;">
            <div>
              <h3 style="color:var(--navy);font-size:1.25rem;font-weight:800;">Student Portal</h3>
              <p style="font-size:0.875rem;color:var(--slate-600);margin-top:0.5rem;">File a lost/found ticket, browse verified items, explore the 2D map, and track your own tickets.</p>
            </div>
            <button class="btn btn-primary" onclick="go('student-auth')">Enter Student Portal →</button>
          </div>
          <div class="card flex flex-col justify-between" style="background:var(--navy);color:#fff;gap:1.5rem;">
            <div>
              <h3 style="font-size:1.25rem;font-weight:800;">Admin Portal</h3>
              <p style="font-size:0.875rem;color:#cbd5e1;margin-top:0.5rem;">Authorized campus personnel command center for verifying tickets and updating statuses.</p>
            </div>
            <button class="btn btn-amber" onclick="go('admin-auth')">Enter Admin Portal →</button>
          </div>
        </div>
      </main>
    `;
    return;
  }

if (state.route === 'student-auth' || state.route === 'admin-auth') {
    const isAdmin = state.route === 'admin-auth';
    app.innerHTML = `
      <div class="flex items-center justify-center" style="min-height:100vh;padding:1rem;background:${isAdmin ? 'var(--navy-dark)' : 'var(--bg)'};">
        <div class="card" style="max-width:420px;width:100%;${isAdmin ? 'background:var(--navy);color:#fff;border-color:#334155;' : ''}">
          <button style="font-size:0.75rem;color:${isAdmin ? '#cbd5e1' : 'var(--slate-500)'};margin-bottom:1rem;" onclick="go('gateway')">← Back to Gateway</button>
          <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:1rem;">${isAdmin ? 'Administrator Sign In' : 'Student Sign In'}</h2>
          <form onsubmit="handleLogin(event, '${isAdmin ? 'admin' : 'student'}')">
            <div class="form-group">
              <label class="form-label" style="${isAdmin ? 'color:#e2e8f0;' : ''}">${isAdmin ? 'Username / Email' : 'Email'}</label>
              <input id="login-email" type="${isAdmin ? 'text' : 'email'}" required class="form-input" placeholder="${isAdmin ? 'Enter Admin' : 'student@spcf.edu.ph'}" />
            </div>
            <div class="form-group">
              <label class="form-label" style="${isAdmin ? 'color:#e2e8f0;' : ''}">Password</label>
              <input id="login-password" type="password" required class="form-input" placeholder="••••••••" />
            </div>
            <button type="submit" class="btn ${isAdmin ? 'btn-amber' : 'btn-primary'}" style="width:100%;">Sign In</button>
          </form>
          ${!isAdmin ? `
          <div style="margin-top:1rem;padding:0.75rem;border-radius:0.75rem;background:#fef3c7;font-size:0.75rem;" class="flex justify-between items-center">
            <span>Demo: student@spcf.edu.ph / student123</span>
            <button class="btn btn-amber" style="padding:0.3rem 0.6rem;font-size:0.7rem;" onclick="fillDemo('student')">Fill</button>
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

    if (state.studentTab === 'dashboard') {
      content = `
        <div class="grid grid-3" style="margin-bottom:1.5rem;">
          <div class="card"><p style="font-size:0.75rem;color:var(--slate-500);font-weight:700;">ACTIVE LOST</p><p style="font-size:1.8rem;font-weight:800;color:var(--red);">${state.reports.filter((r) => r.type === 'Lost').length}</p></div>
          <div class="card"><p style="font-size:0.75rem;color:var(--slate-500);font-weight:700;">FOUND ITEMS</p><p style="font-size:1.8rem;font-weight:800;color:var(--emerald);">${state.reports.filter((r) => r.type === 'Found').length}</p></div>
          <div class="card"><p style="font-size:0.75rem;color:var(--slate-500);font-weight:700;">MY TICKETS</p><p style="font-size:1.8rem;font-weight:800;color:var(--blue);">${myTickets.length}</p></div>
        </div>
        ${renderCampusMap(false)}
      `;
    } else if (state.studentTab === 'report') {
      content = `
        <div class="card" style="max-width:650px;margin:0 auto;">
          <h2 style="color:var(--navy);margin-bottom:1rem;">File a Lost or Found Ticket</h2>
          <form onsubmit="handleTicketSubmit(event)">
            <div class="grid grid-2">
              <div class="form-group"><label class="form-label">Type</label><select id="t-type" class="form-select"><option>Lost</option><option>Found</option></select></div>
              <div class="form-group"><label class="form-label">Category</label><select id="t-category" class="form-select">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></div>
            </div>
            <div class="form-group"><label class="form-label">Item Name</label><input id="t-title" required class="form-input" placeholder="e.g., Blue Hydroflask" /></div>
            <div class="form-group"><label class="form-label">Campus Building</label><select id="t-building" class="form-select">${CAMPUS_BUILDINGS.map((b) => `<option value="${b.id}">${b.name}</option>`).join('')}</select></div>
            <div class="form-group"><label class="form-label">Description</label><textarea id="t-desc" required rows="3" class="form-textarea"></textarea></div>
            <div class="form-group">
           <label class="form-label">Attach Photos / Files (Optional)</label>
           <input id="t-files" type="file" multiple accept="image/*,.pdf,.doc,.docx,.txt" class="form-input" style="padding:0.45rem;" />
           <small style="font-size:0.7rem;color:var(--slate-500);">You can select multiple images or documents.</small>
         </div>
            <button type="submit" class="btn btn-navy" style="width:100%;">Submit Report</button>
          </form>
        </div>
      `;
    } else if (state.studentTab === 'map') {
      content = renderCampusMap(false);
    } else if (state.studentTab === 'browse') {
      content = `
        <div class="grid grid-3">
          ${state.reports.filter((r) => r.status !== 'Archived').map((r) => `
            <div class="card">
              <div class="flex justify-between" style="margin-bottom:0.5rem;">
                <span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span>
                <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
              </div>
              <h3 style="color:var(--navy);font-size:1rem;">${r.title}</h3>
              <p style="font-size:0.78rem;color:var(--slate-600);margin:0.4rem 0;">${r.description}</p>
              <p style="font-size:0.72rem;color:var(--slate-500);">${r.buildingName} • ${r.date}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.studentTab === 'my-tickets') {
      content = myTickets.map((r) => `
        <div class="card flex justify-between items-center" style="margin-bottom:0.75rem;">
          <div>
            <span class="badge ${getStatusBadgeClass(r.status)}">${r.status}</span>
            <h3 style="color:var(--navy);font-size:1rem;margin-top:0.25rem;">${r.title}</h3>
            <p style="font-size:0.75rem;color:var(--slate-500);">${r.buildingName} • ${r.date}</p>
          </div>
         <td>
         <button class="btn btn-primary" style="padding:0.3rem 0.6rem;font-size:0.72rem;margin-right:0.25rem;" onclick="openAdminPreview('${r.id}')">View Proof</button>
         <button class="btn btn-danger" style="padding:0.3rem 0.6rem;font-size:0.72rem;" onclick="deleteReport('${r.id}')">Delete</button>
         </td>
          <button class="btn btn-danger" onclick="deleteReport('${r.id}')">Delete</button>
        </div>
      `).join('') || '<div class="card">No tickets submitted yet.</div>';
    }

    app.innerHTML = `
      <header class="header">
        <div class="container flex justify-between items-center" style="flex-wrap:wrap;gap:0.5rem;">
          <strong style="color:var(--navy);">SPCF Student Portal (${state.currentUser.name})</strong>
          <nav class="flex gap-2" style="flex-wrap:wrap;">
            ${['dashboard', 'report', 'browse', 'map', 'my-tickets'].map((t) => `<button class="nav-btn ${state.studentTab === t ? 'active' : ''}" onclick="state.studentTab='${t}';render();">${t.toUpperCase()}</button>`).join('')}
            <button class="btn btn-outline" style="padding:0.35rem 0.7rem;font-size:0.75rem;" onclick="logout()">Logout</button>
          </nav>
        </div>
      </header>
      <main class="container" style="padding:1.5rem 1rem;">${content}</main>
    `;
    return;
  }

  if (state.route === 'admin-portal') {
    let adminContent = '';
    if (state.adminTab === 'overview') {
      adminContent = `
        <div class="grid grid-3" style="margin-bottom:1.5rem;">
          <div class="card"><p style="font-size:0.75rem;color:var(--slate-500);font-weight:700;">TOTAL REPORTS</p><p style="font-size:1.8rem;font-weight:800;color:var(--navy);">${state.reports.length}</p></div>
          <div class="card" style="background:var(--amber-light);"><p style="font-size:0.75rem;color:#92400e;font-weight:700;">PENDING VERIFICATION</p><p style="font-size:1.8rem;font-weight:800;color:#b45309;">${state.reports.filter((r) => r.status === 'Pending Verification').length}</p></div>
          <div class="card"><p style="font-size:0.75rem;color:var(--slate-500);font-weight:700;">CLAIMED / RETURNED</p><p style="font-size:1.8rem;font-weight:800;color:var(--emerald);">${state.reports.filter((r) => r.status === 'Claimed / Returned').length}</p></div>
        </div>
        ${renderCampusMap(true)}
      `;
    } else if (state.adminTab === 'manage') {
      adminContent = `
        <div class="card" style="padding:0;overflow-x:auto;">
          <table>
            <thead><tr><th>Item</th><th>Type</th><th>Building</th><th>Reporter</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${state.reports.map((r) => `
                <tr>
                  <td><strong>${r.title}</strong><br><small>${r.id}</small></td>
                  <td><span class="badge ${r.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${r.type}</span></td>
                  <td>${r.buildingName}</td>
                  <td>${r.reporterName}</td>
                  <td>
                    <select class="form-select" style="padding:0.25rem;font-size:0.75rem;" onchange="updateReportStatus('${r.id}', this.value)">
                      ${STATUSES.map((s) => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                  </td>
                  <td style="white-space:nowrap;">
  <button class="btn btn-primary" style="padding:0.3rem 0.6rem;font-size:0.72rem;margin-right:0.25rem;" onclick="openAdminPreview('${r.id}')">View Proof</button>
  <button class="btn btn-danger" style="padding:0.3rem 0.6rem;font-size:0.72rem;" onclick="deleteReport('${r.id}')">Delete</button>
</td>
                  
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      adminContent = renderCampusMap(true);
    }

    app.innerHTML = `
      <div class="admin-shell">
        <aside class="admin-sidebar">
          <h2 style="font-size:1.1rem;font-weight:800;margin-bottom:1.5rem;color:var(--amber);">SPCF Admin Center</h2>
          <button class="admin-nav-btn ${state.adminTab === 'overview' ? 'active' : ''}" onclick="state.adminTab='overview';render();">Overview Dashboard</button>
          <button class="admin-nav-btn ${state.adminTab === 'manage' ? 'active' : ''}" onclick="state.adminTab='manage';render();">Manage Reports</button>
          <button class="admin-nav-btn ${state.adminTab === 'map' ? 'active' : ''}" onclick="state.adminTab='map';render();">Campus Map View</button>
          <button class="btn btn-outline" style="margin-top:auto;background:rgba(255,255,255,0.1);color:#fff;border:none;" onclick="logout()">Sign Out</button>
        </aside>
       <main class="admin-main">${adminContent}</main>
        ${renderAdminPreviewModal()}
      </div>
    `;
  }
}

// Initialize App
window.onload = render;