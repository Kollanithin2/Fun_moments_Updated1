const roles = {
  admin: { label: "Admin", view: true, write: true, download: true, admin: true },
  "read-write-download": { label: "Read, write, download", view: true, write: true, download: true, admin: false },
  "view-download": { label: "View and download", view: true, write: false, download: true, admin: false },
  "view-only": { label: "View only", view: true, write: false, download: false, admin: false },
};

const avatarColors = ["#7ee0b8", "#81a9ff", "#ff9b7a", "#f4c76f", "#c6a7ff", "#ffb2c2"];
const storageKeys = {
  users: "fun-movements-users-v2",
  media: "fun-movements-media-v2",
  albums: "fun-movements-albums-v2",
};

// Seed mock media items with public URLs (loaded if media storage is empty)
const mockMedia = [
  {
    id: "mock-1",
    title: "Yosemite Sunrise",
    fileName: "yosemite.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 2450123,
    ownerId: "u-admin",
    createdAt: "2026-05-24T08:30:00Z",
    favorite: true,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["Sarah"],
    shared: true,
    screenshot: false,
    coords: [37.7456, -119.5332],
    metadata: {
      camera: "iPhone 15 Pro",
      dimensions: "4032 x 3024",
      takenAt: "2026-05-24 08:30",
      location: "Yosemite Valley, CA",
      lastModified: "2026-05-24 08:30"
    }
  },
  {
    id: "mock-2",
    title: "Forest Stream in Sunlight",
    fileName: "forest_stream.mp4",
    type: "video",
    mimeType: "video/mp4",
    size: 15402000,
    ownerId: "u-admin",
    createdAt: "2026-05-24T09:12:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    peopleTags: ["John"],
    shared: false,
    screenshot: false,
    coords: [37.8972, -122.5811],
    metadata: {
      camera: "GoPro Hero 12",
      dimensions: "1920 x 1080",
      takenAt: "2026-05-24 09:12",
      location: "Muir Woods, CA",
      lastModified: "2026-05-24 09:12"
    }
  },
  {
    id: "mock-3",
    title: "Spring Meadow Flowers",
    fileName: "spring_meadow.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 1890450,
    ownerId: "u-admin",
    createdAt: "2026-05-23T14:20:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1500627869374-13cd993b1115?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["Sarah", "John"],
    shared: true,
    screenshot: false,
    coords: [38.2919, -122.4580],
    metadata: {
      camera: "iPhone 15 Pro",
      dimensions: "4032 x 3024",
      takenAt: "2026-05-23 14:20",
      location: "Sonoma Valley, CA",
      lastModified: "2026-05-23 14:20"
    }
  },
  {
    id: "mock-4",
    title: "Santorini Coastline View",
    fileName: "santorini.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 8400000,
    ownerId: "u-admin",
    createdAt: "2026-04-15T11:00:00Z",
    favorite: true,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    peopleTags: [],
    shared: false,
    screenshot: false,
    coords: [36.4618, 25.3753],
    metadata: {
      camera: "Sony Alpha 7R V",
      dimensions: "9504 x 6336",
      takenAt: "2026-04-15 11:00",
      location: "Oia, Greece",
      lastModified: "2026-04-15 11:00"
    }
  },
  {
    id: "mock-5",
    title: "Waterfall in Deep Forest",
    fileName: "waterfall.mp4",
    type: "video",
    mimeType: "video/mp4",
    size: 23100000,
    ownerId: "u-admin",
    createdAt: "2026-04-14T15:45:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
    peopleTags: [],
    shared: false,
    screenshot: false,
    coords: [44.0682, -123.0863],
    metadata: {
      camera: "iPhone 14 Pro",
      dimensions: "3840 x 2160",
      takenAt: "2026-04-14 15:45",
      location: "Oregon, USA",
      lastModified: "2026-04-14 15:45"
    }
  },
  {
    id: "mock-6",
    title: "Golden Sunset over Ocean",
    fileName: "sunset.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 6200000,
    ownerId: "u-admin",
    createdAt: "2025-12-25T17:10:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["John"],
    shared: true,
    screenshot: false,
    coords: [34.0259, -118.7798],
    metadata: {
      camera: "Canon EOS R5",
      dimensions: "8192 x 5464",
      takenAt: "2025-12-25 17:10",
      location: "Malibu, CA",
      lastModified: "2025-12-25 17:10"
    }
  },
  {
    id: "mock-7",
    title: "Beach Day Paradise Palms",
    fileName: "beach.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 1980400,
    ownerId: "u-admin",
    createdAt: "2025-08-12T10:15:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["Sarah"],
    shared: true,
    screenshot: false,
    coords: [20.7984, -156.3319],
    metadata: {
      camera: "iPhone 14 Pro",
      dimensions: "4032 x 3024",
      takenAt: "2025-08-12 10:15",
      location: "Maui, Hawaii",
      lastModified: "2025-08-12 10:15"
    }
  },
  {
    id: "mock-8",
    title: "Waves Breaking Close-Up",
    fileName: "ocean_waves.mp4",
    type: "video",
    mimeType: "video/mp4",
    size: 18400000,
    ownerId: "u-admin",
    createdAt: "2025-08-11T16:30:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-in-the-ocean-1527-large.mp4",
    peopleTags: [],
    shared: false,
    screenshot: false,
    coords: [21.3069, -157.8583],
    metadata: {
      camera: "DJI Mavic 3",
      dimensions: "3840 x 2160",
      takenAt: "2025-08-11 16:30",
      location: "Oahu, Hawaii",
      lastModified: "2025-08-11 16:30"
    }
  },
  {
    id: "mock-9",
    title: "Autumn Mountain Hiking",
    fileName: "hiking.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 7800000,
    ownerId: "u-admin",
    createdAt: "2024-10-18T13:40:00Z",
    favorite: true,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["Sarah", "John"],
    shared: true,
    screenshot: false,
    coords: [46.0207, 7.7491],
    metadata: {
      camera: "Sony Alpha 7R V",
      dimensions: "9504 x 6336",
      takenAt: "2024-10-18 13:40",
      location: "Zermatt, Switzerland",
      lastModified: "2024-10-18 13:40"
    }
  },
  {
    id: "mock-10",
    title: "Deep Forest Pathway",
    fileName: "forest_path.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 5400000,
    ownerId: "u-admin",
    createdAt: "2024-10-17T09:20:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80",
    peopleTags: [],
    shared: false,
    screenshot: false,
    coords: [48.0802, 8.1639],
    metadata: {
      camera: "Fujifilm X-T5",
      dimensions: "7728 x 5152",
      takenAt: "2024-10-17 09:20",
      location: "Black Forest, Germany",
      lastModified: "2024-10-17 09:20"
    }
  },
  {
    id: "mock-11",
    title: "Hot Air Balloon Flight",
    fileName: "balloons.jpg",
    type: "photo",
    mimeType: "image/jpeg",
    size: 1540300,
    ownerId: "u-admin",
    createdAt: "2024-05-10T06:15:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["John"],
    shared: false,
    screenshot: false,
    coords: [38.6431, 34.8289],
    metadata: {
      camera: "iPhone 13 Pro",
      dimensions: "4032 x 3024",
      takenAt: "2024-05-10 06:15",
      location: "Cappadocia, Turkey",
      lastModified: "2024-05-10 06:15"
    }
  },
  {
    id: "mock-12",
    title: "Starry Space Nebula",
    fileName: "space_stars.mp4",
    type: "video",
    mimeType: "video/mp4",
    size: 32000000,
    ownerId: "u-admin",
    createdAt: "2024-01-01T00:05:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4",
    peopleTags: [],
    shared: false,
    screenshot: false,
    coords: null,
    metadata: {
      camera: "Hubble Space Telescope",
      dimensions: "1920 x 1080",
      takenAt: "2024-01-01 00:05",
      location: "Deep Space",
      lastModified: "2024-01-01 00:05"
    }
  },
  {
    id: "mock-13",
    title: "Screenshot Web App UI",
    fileName: "Screenshot_UI.png",
    type: "photo",
    mimeType: "image/png",
    size: 1024340,
    ownerId: "u-admin",
    createdAt: "2026-05-24T10:00:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    peopleTags: [],
    shared: false,
    screenshot: true,
    coords: [37.7749, -122.4194],
    metadata: {
      camera: "MacBook Pro",
      dimensions: "2880 x 1800",
      location: "San Francisco, CA",
      takenAt: "2026-05-24 10:00",
      lastModified: "2026-05-24 10:00"
    }
  },
  {
    id: "mock-14",
    title: "Screenshot Control Center",
    fileName: "Screenshot_CC.png",
    type: "photo",
    mimeType: "image/png",
    size: 954000,
    ownerId: "u-admin",
    createdAt: "2026-05-23T15:42:00Z",
    favorite: false,
    hidden: false,
    trashed: false,
    url: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
    peopleTags: ["Sarah"],
    shared: false,
    screenshot: true,
    coords: [34.0522, -118.2437],
    metadata: {
      camera: "iPhone 15 Pro",
      dimensions: "1179 x 2556",
      takenAt: "2026-05-23 15:42",
      lastModified: "2026-05-23 15:42"
    }
  }
];

const initialUsers = [
  {
    id: "u-admin",
    name: "Administrator",
    userId: "admin",
    password: "Admin@123",
    role: "admin",
    createdAt: new Date().toISOString(),
  },
];

const urlParams = new URLSearchParams(window.location.search);
const sharedMediaId = urlParams.get("media");

const state = {
  users: normalizeUsers(load(storageKeys.users, initialUsers)),
  media: load(storageKeys.media, []),
  albums: load(storageKeys.albums, {}),
  currentUserId: null,
  currentTab: "photos", // sidebar current active item
  libraryMode: "all", // iOS library modes: all, days, months, years
  aspectRatioMode: "square", // square vs original
  gridZoom: 5,
  theme: "dark",
  history: ["photos"],
  historyIndex: 0,
  currentMediaId: null,
  viewerSequence: [],
  viewerRotation: 0,
  slideshowTimer: null,
  swipeStartX: 0,
  swipeStartY: 0,
  urls: new Map(),
  shareMediaId: sharedMediaId,
  multiSelectMode: false,
  selectedMediaIds: [],
  ccBrightness: 100,
  ccVolume: 100,
  gdriveClientId: localStorage.getItem("gdrive_client_id") || "",
  gdriveAccessToken: localStorage.getItem("gdrive_access_token") || null,
  gdriveFolderId: localStorage.getItem("gdrive_folder_id") || null,
  gdriveMetadataFileId: localStorage.getItem("gdrive_metadata_file_id") || null,
  gdriveSyncEnabled: localStorage.getItem("gdrive_sync_enabled") === "true",
  gdriveConnected: false,
};

// Seed default mock elements if user has no media files or outdated files
if (state.media.length === 0 || !state.media.some(m => m.id === "mock-13")) {
  state.media = [...mockMedia];
}

const els = {
  welcomeScreen: document.querySelector("#welcomeScreen"),
  loginScreen: document.querySelector("#loginScreen"),
  workspace: document.querySelector("#workspace"),
  startButton: document.querySelector("#startButton"),
  demoButton: document.querySelector("#demoButton"),
  loginForm: document.querySelector("#loginForm"),
  loginUserId: document.querySelector("#loginUserId"),
  loginPassword: document.querySelector("#loginPassword"),
  loginPanel: document.querySelector(".login-panel"),
  welcomeToast: document.querySelector("#welcomeToast"),
  permissionsBtn: document.querySelector("#permissionsBtn"),
  permissionsDropdown: document.querySelector("#permissionsDropdown"),
  permissionsDropdownList: document.querySelector("#permissionsDropdownList"),
  mediaGrid: document.querySelector("#mediaGrid"),
  searchInput: document.querySelector("#searchInput"),
  viewTitle: document.querySelector("#viewTitle"),
  fileInput: document.querySelector("#fileInput"),
  pickFilesButton: document.querySelector("#pickFilesButton"),
  uploadZone: document.querySelector("#uploadZone"),
  uploadList: document.querySelector("#uploadList"),
  userList: document.querySelector("#userList"),
  addUserForm: document.querySelector("#addUserForm"),
  newUserName: document.querySelector("#newUserName"),
  newUserId: document.querySelector("#newUserId"),
  newUserPassword: document.querySelector("#newUserPassword"),
  newUserRole: document.querySelector("#newUserRole"),
  viewerDialog: document.querySelector("#viewerDialog"),
  viewerContent: document.querySelector("#viewerContent"),
  infoPanel: document.querySelector("#infoPanel"),
  viewerBottomBar: document.querySelector("#viewerBottomBar"),
  viewerFilmstrip: document.querySelector("#viewerFilmstrip"),
  viewerPrev: document.querySelector("#viewerPrev"),
  viewerNext: document.querySelector("#viewerNext"),
  logoutButton: document.querySelector("#logoutButton"),
  profileChip: document.querySelector("#profileChip"),
  galleryScrollContainer: document.querySelector("#galleryScrollContainer"),
  
  // macOS UI elements
  sidebar: document.querySelector("#sidebar"),
  sidebarToggleBtn: document.querySelector("#sidebarToggleBtn"),
  historyBackBtn: document.querySelector("#historyBackBtn"),
  historyForwardBtn: document.querySelector("#historyForwardBtn"),

  aspectRatioBtn: document.querySelector("#aspectRatioBtn"),
  themeToggleBtn: document.querySelector("#themeToggleBtn"),
  librarySegmentedControl: document.querySelector("#librarySegmentedControl"),
  sidebarAlbumsList: document.querySelector("#sidebarAlbumsList"),
  addAlbumBtn: document.querySelector("#addAlbumBtn"),
  createAlbumDialog: document.querySelector("#createAlbumDialog"),
  createAlbumForm: document.querySelector("#createAlbumForm"),
  cancelCreateAlbumBtn: document.querySelector("#cancelCreateAlbumBtn"),
  newAlbumNameInput: document.querySelector("#newAlbumNameInput"),
  viewerCloseBtn: document.querySelector("#viewerCloseBtn"),

  // Phase 2 Elements
  multiSelectToggleBtn: document.querySelector("#multiSelectToggleBtn"),
  batchActionsBar: document.querySelector("#batchActionsBar"),
  batchCountText: document.querySelector("#batchCountText"),
  batchFavBtn: document.querySelector("#batchFavBtn"),
  batchDownloadBtn: document.querySelector("#batchDownloadBtn"),
  batchDeleteBtn: document.querySelector("#batchDeleteBtn"),
  batchCancelBtn: document.querySelector("#batchCancelBtn"),
  mobileActionSheet: document.querySelector("#mobileActionSheet"),
  sheetFavBtn: document.querySelector("#sheetFavBtn"),
  sheetShareBtn: document.querySelector("#sheetShareBtn"),
  sheetDownloadBtn: document.querySelector("#sheetDownloadBtn"),
  sheetDeleteBtn: document.querySelector("#sheetDeleteBtn"),
  sheetCancelBtn: document.querySelector("#sheetCancelBtn"),
  memoriesSlideshow: document.querySelector("#memoriesSlideshow"),
  closeSlideshowBtn: document.querySelector("#closeSlideshowBtn"),
  slideshowContainer: document.querySelector("#slideshowContainer"),
  slideshowProgress: document.querySelector("#slideshowProgress"),
  slideshowTitle: document.querySelector("#slideshowTitle"),
  slideshowDate: document.querySelector("#slideshowDate"),
};

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function save() {
  localStorage.setItem(storageKeys.users, JSON.stringify(state.users));
  localStorage.setItem(storageKeys.media, JSON.stringify(state.media));
  localStorage.setItem(storageKeys.albums, JSON.stringify(state.albums));
  
  // Asynchronously save to Google Drive if connected
  if (state.gdriveConnected) {
    syncGDriveMetadata().catch(err => {
      console.error("Failed to sync metadata to Google Drive:", err);
    });
  }
}

// ═══ Apple Photos Layout & Spring Physics Rebuild Utilities ═══

class SpringSolver {
  constructor({ mass = 1, stiffness = 160, damping = 18, initialPosition = 0, initialVelocity = 0, target = 0, onUpdate, onComplete }) {
    this.mass = mass;
    this.stiffness = stiffness;
    this.damping = damping;
    this.x = initialPosition;
    this.v = initialVelocity;
    this.target = target;
    this.onUpdate = onUpdate;
    this.onComplete = onComplete;
    this.animId = null;
    this.lastTime = null;
  }
  
  start() {
    this.lastTime = performance.now();
    this.animId = requestAnimationFrame(this.tick.bind(this));
  }
  
  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }
  
  tick(now) {
    let dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    
    if (dt > 0.1) dt = 0.1; // clamp frame step to prevent physics explosion
    
    const fSpring = -this.stiffness * (this.x - this.target);
    const fDamping = -this.damping * this.v;
    const a = (fSpring + fDamping) / this.mass;
    
    this.v += a * dt;
    this.x += this.v * dt;
    
    this.onUpdate(this.x, this.v);
    
    const settled = Math.abs(this.v) < 0.005 && Math.abs(this.x - this.target) < 0.005;
    if (settled) {
      this.x = this.target;
      this.v = 0;
      this.onUpdate(this.x, this.v);
      if (this.onComplete) this.onComplete();
    } else {
      this.animId = requestAnimationFrame(this.tick.bind(this));
    }
  }
}

function lerp(start, end, amt) {
  return (1 - amt) * start + amt * end;
}

function getAspectRatio(item) {
  if (item.metadata && item.metadata.dimensions) {
    const parts = item.metadata.dimensions.split("x");
    if (parts.length === 2) {
      const w = parseFloat(parts[0]);
      const h = parseFloat(parts[1]);
      if (w && h) return w / h;
    }
  }
  // Default fallbacks based on type
  if (item.type === "video") return 16 / 9;
  return 4 / 3;
}

function groupMediaByDate(items) {
  const groups = [];
  let currentGroup = null;
  
  items.forEach(item => {
    const date = mediaDate(item);
    const dateKey = date.toISOString().split('T')[0];
    
    if (!currentGroup || currentGroup.dateKey !== dateKey) {
      currentGroup = {
        dateKey,
        dateObj: date,
        items: []
      };
      groups.push(currentGroup);
    }
    currentGroup.items.push(item);
  });
  
  return groups;
}

function getGroupLocation(items) {
  const locations = items
    .map(item => item.metadata?.location)
    .filter(Boolean);
  if (locations.length === 0) return "";
  
  const counts = {};
  let maxLoc = locations[0];
  let maxCount = 0;
  locations.forEach(loc => {
    counts[loc] = (counts[loc] || 0) + 1;
    if (counts[loc] > maxCount) {
      maxCount = counts[loc];
      maxLoc = loc;
    }
  });
  return maxLoc;
}

function formatGroupDate(date) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  
  const dateStr = date.toDateString();
  if (dateStr === today.toDateString()) return "Today";
  if (dateStr === yesterday.toDateString()) return "Yesterday";
  
  return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
}

function getContainerWidth() {
  const container = document.querySelector('#galleryScrollContainer');
  if (!container) return window.innerWidth;
  const padding = 32; // 16px left/right
  return Math.max(300, container.clientWidth - padding);
}

function buildJustifiedRowsForSection(items, containerWidth, targetHeight) {
  const gap = 2;
  const rows = [];
  let currentRow = [];
  let currentSumRatio = 0;
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    let ratio = getAspectRatio(item);
    
    // Asymmetric storytelling: favorited items display larger
    if (item.favorite && state.currentTab !== "favorites") {
      ratio = ratio * 1.35;
    }
    
    // Intelligent panorama priority
    if (ratio >= 2.5 && currentRow.length === 0) {
      rows.push({
        items: [{ item, ratio }],
        height: Math.min(targetHeight * 1.4, containerWidth / ratio)
      });
      continue;
    }
    
    currentRow.push({ item, ratio });
    currentSumRatio += ratio;
    
    const numGaps = currentRow.length - 1;
    const rowHeight = (containerWidth - numGaps * gap) / currentSumRatio;
    
    if (rowHeight <= targetHeight || currentRow.length >= 6) {
      rows.push({
        items: [...currentRow],
        height: rowHeight
      });
      currentRow = [];
      currentSumRatio = 0;
    }
  }
  
  if (currentRow.length > 0) {
    const numGaps = currentRow.length - 1;
    const rowHeight = (containerWidth - numGaps * gap) / currentSumRatio;
    
    if (rowHeight > targetHeight * 1.4) {
      rows.push({
        items: [...currentRow],
        height: targetHeight,
        incomplete: true
      });
    } else {
      rows.push({
        items: [...currentRow],
        height: rowHeight
      });
    }
  }
  
  return rows;
}

function renderJustifiedRow(row, containerWidth) {
  const gap = 2;
  const height = row.height;
  
  const htmlItems = row.items.map(entry => {
    let width = height * entry.ratio;
    if (row.incomplete) {
      // Incomplete rows don't stretch to full width
      width = height * getAspectRatio(entry.item);
    }
    return renderGalleryTileJustified(entry.item, width, height);
  });
  
  const rowStyle = `display: flex; gap: ${gap}px; margin-bottom: ${gap}px; width: 100%; height: ${height}px; justify-content: flex-start; overflow: visible;`;
  return `<div class="justified-row" style="${rowStyle}">${htmlItems.join("")}</div>`;
}

function renderGalleryTileJustified(item, width, height) {
  const owner = state.users.find((user) => user.id === item.ownerId) || state.users[0];
  const url = mediaUrl(item);
  const isVideo = item.type === "video";
  
  let filterStyle = "";
  if (item.adjustments) {
    const adj = item.adjustments;
    const brightnessVal = 100 + Number(adj.exposure || 0);
    const contrastVal = 100 + Number(adj.contrast || 0);
    const saturateVal = 100 + Number(adj.saturation || 0);
    const hueVal = Number(adj.warmth || 0);
    filterStyle = `style="filter: brightness(${brightnessVal}%) contrast(${contrastVal}%) saturate(${saturateVal}%) hue-rotate(${hueVal}deg);"`;
  }
  
  const preview = url
    ? isVideo
      ? `<video class="thumb" preload="metadata" src="${url}" muted playsinline ${filterStyle}></video>`
      : `<img class="thumb" loading="lazy" decoding="async" src="${url}" alt="${escapeHtml(item.title)}" ${filterStyle} />`
    : `<div class="thumb poster">${isVideo ? "VIDEO" : "PHOTO"}</div>`;
    
  const heartIcon = item.favorite ? `<i data-lucide="heart" class="tile-heart-lucide"></i>` : "";
  const durationBadge = isVideo ? `<span class="video-duration-badge"><i data-lucide="video" style="width: 10px; height: 10px; stroke-width: 2.5px;"></i> 0:05</span>` : "";
  
  const isSelected = state.selectedMediaIds.includes(item.id);
  const selectedClass = isSelected ? "selected" : "";
  const selectCheckbox = `<div class="tile-checkbox"></div>`;
  
  const glowStyle = url ? `background-image: url('${url}');` : "";
  
  return `
    <article class="media-card gallery-tile justified-item ${selectedClass}" data-open="${item.id}" tabindex="0" aria-label="Open ${escapeHtml(item.title)}" style="width: ${width}px; height: ${height}px;">
      <div class="tile-glow" style="${glowStyle}"></div>
      <div class="tile-media-wrapper">
        ${preview}
      </div>
      ${selectCheckbox}
      ${heartIcon}
      ${durationBadge}
      <div class="tile-overlay">
        <span class="profile-chip" style="border: 0; padding: 0; margin: 0;">
          ${avatarMarkup(owner)}
          <span class="profile-text" style="color: #ffffff; font-weight: 500;">${escapeHtml(owner.name)}</span>
        </span>
        <button class="card-menu-btn" title="Media Actions"><i data-lucide="ellipsis" style="width: 14px; height: 14px;"></i></button>
      </div>
    </article>
  `;
}

function normalizeUsers(users) {
  const mapped = users.map((user, index) => ({
    id: user.id || crypto.randomUUID(),
    name: user.name || `User ${index + 1}`,
    userId: user.userId || slugify(user.name || `user${index + 1}`),
    password: user.password || "ChangeMe123",
    role: roles[user.role] ? user.role : "view-only",
    createdAt: user.createdAt || new Date().toISOString(),
  }));

  if (!mapped.some((user) => user.role === "admin")) {
    mapped.unshift(initialUsers[0]);
  }

  return mapped;
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/(^\.|\.$)/g, "");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function formatBytes(bytes = 0) {
  if (!bytes) return "Unknown";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index ? 1 : 0)} ${units[index]}`;
}

function formatDate(value) {
  if (!value) return "Unknown";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function mediaDate(item) {
  const value = item.metadata?.takenAt || item.createdAt;
  const parsed = value ? new Date(value.replace?.(" ", "T") || value) : new Date();
  return Number.isNaN(parsed.getTime()) ? new Date(item.createdAt || Date.now()) : parsed;
}

function currentUser() {
  return state.users.find((user) => user.id === state.currentUserId);
}

function currentRole() {
  return roles[currentUser()?.role || "view-only"];
}

function initialsFor(user) {
  return user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function avatarFor(user) {
  const score = [...user.name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return { initials: initialsFor(user), color: avatarColors[score % avatarColors.length] };
}

function avatarMarkup(user) {
  const avatar = avatarFor(user);
  return `<span class="avatar" style="--avatar-bg:${avatar.color}" aria-hidden="true">${escapeHtml(avatar.initials)}</span>`;
}

function showLogin() {
  els.welcomeScreen.classList.add("login-launching");
  window.setTimeout(() => {
    els.welcomeScreen.classList.add("hidden");
    els.welcomeScreen.classList.remove("login-launching");
  }, 260);
  els.loginScreen.classList.remove("hidden");
  els.loginPanel.classList.remove("auth-success", "hidden");
  els.welcomeToast.classList.add("hidden");
  els.loginUserId.focus();
}

function showWorkspace() {
  els.loginScreen.classList.add("hidden");
  els.welcomeScreen.classList.add("hidden");
  els.workspace.classList.remove("hidden");
  
  initTheme();
  initHistory();
  renderSidebarAlbums();
  renderShell();
  setTabState("photos");
  if (window.lucide) window.lucide.createIcons();
  // Scroll and Resize behavior
  const scrollContainer = document.querySelector('#galleryScrollContainer');
  const toolbar = document.querySelector('.content-header');
  if (scrollContainer && toolbar) {
    let lastScrollY = 0;
    scrollContainer.addEventListener('scroll', () => {
      const scrollY = scrollContainer.scrollTop;
      if (scrollY > 40 && scrollY > lastScrollY) {
        toolbar.classList.add('toolbar-scrolled');
      } else if (scrollY < lastScrollY || scrollY < 20) {
        toolbar.classList.remove('toolbar-scrolled');
      }
      lastScrollY = scrollY;
    }, { passive: true });

    // Resize observer to handle fluid row justification
    let resizeTimeout;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (!els.workspace.classList.contains("hidden") && 
            !["upload", "admin"].includes(state.currentTab)) {
          renderGallery();
        }
      }, 30);
    });
    resizeObserver.observe(scrollContainer);
  }
  // Handle shared deep link
  if (state.shareMediaId) {
    const targetItem = state.media.find(m => m.id === state.shareMediaId);
    if (targetItem) {
      window.setTimeout(() => {
        openViewer(state.shareMediaId);
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
        window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
        state.shareMediaId = null;
      }, 400);
    }
  }
}

function renderShell() {
  const user = currentUser();
  const role = currentRole();
  els.profileChip.innerHTML = `
    ${avatarMarkup(user)}
    <span class="profile-text"><strong>${escapeHtml(user.name)}</strong><br><small>${escapeHtml(role.label)}</small></span>
  `;
  // Render permissions dropdown
  const permissionsList = [
    { key: "view", label: "View Library", desc: "Browse and view library media" },
    { key: "write", label: "Upload & Edit", desc: "Upload new files and manage media" },
    { key: "download", label: "Download Original", desc: "Save full resolution photos/videos" },
    { key: "admin", label: "Admin Controls", desc: "Manage access, roles, and settings" }
  ];
  
  if (els.permissionsDropdownList) {
    els.permissionsDropdownList.innerHTML = permissionsList.map(p => {
      const hasPermission = !!role[p.key];
      return `
        <div class="permission-item ${hasPermission ? 'granted' : 'restricted'}">
          <div class="permission-status-icon">
            <i data-lucide="${hasPermission ? 'check-circle-2' : 'lock'}" style="width: 16px; height: 16px;"></i>
          </div>
          <div class="permission-info">
            <span class="permission-label">${p.label}</span>
            <span class="permission-desc">${p.desc}</span>
          </div>
        </div>
      `;
    }).join("");
  }
    
  const uploadBtn = document.querySelector("#sidebarUploadBtn");
  const adminBtn = document.querySelector("#sidebarAdminBtn");
  if (uploadBtn) uploadBtn.hidden = !role.write;
  if (adminBtn) adminBtn.hidden = !role.admin;
  
  const mobUploadBtn = document.querySelector('#mobileTabBar [data-mobile-tab="upload"]');
  const mobAdminBtn = document.querySelector('#mobileTabBar [data-mobile-tab="admin"]');
  if (mobUploadBtn) mobUploadBtn.style.display = role.write ? "" : "none";
  if (mobAdminBtn) mobAdminBtn.style.display = role.admin ? "" : "none";
  
  if (window.lucide) window.lucide.createIcons();
}

// macOS theme controls
function initTheme() {
  const savedTheme = localStorage.getItem("fun-movements-theme") || "dark";
  state.theme = savedTheme;
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButton();
}

function toggleTheme() {
  const nextTheme = state.theme === "dark" ? "light" : "dark";
  state.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("fun-movements-theme", nextTheme);
  updateThemeButton();
}

function updateThemeButton() {
  if (els.themeToggleBtn) {
    els.themeToggleBtn.textContent = state.theme === "dark" ? "🌙" : "☀️";
  }
}

// macOS History navigation
function initHistory() {
  state.history = ["photos"];
  state.historyIndex = 0;
  updateHistoryButtons();
}

function navigateToTab(tabId, pushToHistory = true) {
  // Role-based security redirect
  if (tabId === "admin" && !currentRole().admin) {
    tabId = "photos";
  }
  if (tabId === "upload" && !currentRole().write) {
    tabId = "photos";
  }

  if (pushToHistory) {
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(tabId);
    state.historyIndex = state.history.length - 1;
  }
  setTabState(tabId);
  updateHistoryButtons();
}

function goHistoryBack() {
  if (state.historyIndex > 0) {
    state.historyIndex--;
    setTabState(state.history[state.historyIndex]);
    updateHistoryButtons();
  }
}

function goHistoryForward() {
  if (state.historyIndex < state.history.length - 1) {
    state.historyIndex++;
    setTabState(state.history[state.historyIndex]);
    updateHistoryButtons();
  }
}

function updateHistoryButtons() {
  if (els.historyBackBtn) els.historyBackBtn.disabled = state.historyIndex <= 0;
  if (els.historyForwardBtn) els.historyForwardBtn.disabled = state.historyIndex >= state.history.length - 1;
}

// Change active sidebar tab and toggle views
function setTabState(tabId) {
  state.currentTab = tabId;
  
  // Set all sidebar buttons inactive
  document.querySelectorAll(".sidebar .nav-button").forEach(btn => btn.classList.remove("active"));
  
  // Toggle mobile tab bar button active states
  document.querySelectorAll("#mobileTabBar .tab-item").forEach(item => {
    const mobileTab = item.dataset.mobileTab;
    let isActive = false;
    
    if (mobileTab === tabId) {
      isActive = true;
    } else if (mobileTab === "photos" && tabId === "photos") {
      isActive = true;
    } else if (mobileTab === "collections" && (tabId === "collections" || ["recents", "favorites", "memories", "albums-tab", "places-map", "hidden-media", "trash", "images-only", "videos-only", "screenshots", "shared", "settings", "upload", "admin"].includes(tabId) || tabId.startsWith("album-"))) {
      isActive = true;
    }
    item.classList.toggle("active", isActive);
  });

  const mobSearchBtn = document.querySelector("#mobileSearchBtn");
  if (mobSearchBtn) {
    mobSearchBtn.classList.toggle("active", tabId === "search");
  }

  const isUpload = tabId === "upload";
  const isAdmin = tabId === "admin";
  const isSearch = tabId === "search";
  const isSettings = tabId === "settings";
  const isCollections = tabId === "collections";
  
  const galleryView = document.querySelector("#galleryView");
  const uploadView = document.querySelector("#uploadView");
  const adminView = document.querySelector("#adminView");
  const settingsView = document.querySelector("#settingsView");
  const collectionsView = document.querySelector("#collectionsView");
  
  const isSearchActive = tabId === "search";
  document.body.classList.toggle("search-active", isSearchActive);

  // Sync mobile scroll-morphing class based on active tab and scroll position
  if (tabId === "photos") {
    const scrollTop = els.galleryScrollContainer ? els.galleryScrollContainer.scrollTop : 0;
    document.body.classList.toggle("mobile-scrolled-down", scrollTop > 40);
  } else {
    document.body.classList.remove("mobile-scrolled-down");
  }
  
  const countEl = document.querySelector("#headerItemCount");
  if (countEl) {
    countEl.style.display = (isCollections || isUpload || isAdmin || isSettings) ? "none" : "block";
  }

  // Handle mobile header back button visibility
  const mobBackBtn = document.querySelector("#mobileHeaderBackBtn");
  if (mobBackBtn) {
    const isLeafTab = ["favorites", "recents", "hidden-media", "trash", "images-only", "videos-only", "screenshots", "shared", "places-map"].includes(tabId) || tabId.startsWith("album-");
    mobBackBtn.style.display = isLeafTab ? "flex" : "none";
  }

  const albumUploadBtn = document.querySelector("#albumUploadBtn");
  if (albumUploadBtn) {
    if (tabId.startsWith("album-") && currentRole().write) {
      albumUploadBtn.style.display = "inline-flex";
      if (window.lucide) window.lucide.createIcons();
    } else {
      albumUploadBtn.style.display = "none";
    }
  }

  const isSettingsTab = tabId === "settings";
  
  // Adjust display parameters based on route
  if (isUpload) {
    galleryView.classList.add("hidden");
    uploadView.classList.remove("hidden");
    adminView.classList.add("hidden");
    if (settingsView) settingsView.classList.add("hidden");
    if (collectionsView) collectionsView.classList.add("hidden");
    if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = "none";
    if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = "none";
    els.viewTitle.textContent = "Upload Media";
    
    const uploadBtn = document.querySelector("#sidebarUploadBtn");
    if (uploadBtn) uploadBtn.classList.add("active");
    renderUploads();
  } else if (isAdmin) {
    galleryView.classList.add("hidden");
    uploadView.classList.add("hidden");
    adminView.classList.remove("hidden");
    if (settingsView) settingsView.classList.add("hidden");
    if (collectionsView) collectionsView.classList.add("hidden");
    if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = "none";
    if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = "none";
    els.viewTitle.textContent = "Admin Settings";
    
    const adminBtn = document.querySelector("#sidebarAdminBtn");
    if (adminBtn) adminBtn.classList.add("active");
    renderUsers();
  } else if (isSettings) {
    galleryView.classList.add("hidden");
    uploadView.classList.add("hidden");
    adminView.classList.add("hidden");
    if (settingsView) settingsView.classList.remove("hidden");
    if (collectionsView) collectionsView.classList.add("hidden");
    if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = "none";
    if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = "none";
    els.viewTitle.textContent = "Account & Settings";
    
    const settingsBtn = document.querySelector("#sidebarSettingsBtn");
    if (settingsBtn) settingsBtn.classList.add("active");
    
    renderSettingsView();
  } else if (isCollections) {
    galleryView.classList.add("hidden");
    uploadView.classList.add("hidden");
    adminView.classList.add("hidden");
    if (settingsView) settingsView.classList.add("hidden");
    if (collectionsView) collectionsView.classList.remove("hidden");
    if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = "none";
    if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = "none";
    els.viewTitle.textContent = "Collections";
    renderCollectionsView();
  } else {
    galleryView.classList.remove("hidden");
    uploadView.classList.add("hidden");
    adminView.classList.add("hidden");
    if (settingsView) settingsView.classList.add("hidden");
    if (collectionsView) collectionsView.classList.add("hidden");
    
    // Search tab behavior
    const isMobileSearch = tabId === "search";
    const isSpecialTab = ["memories", "places-map", "albums-tab"].includes(tabId);
    if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = (isMobileSearch || isSpecialTab) ? "none" : "flex";
    if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = (isMobileSearch || isSpecialTab) ? "none" : "grid";
    
    if (isMobileSearch) {
      els.viewTitle.textContent = "Search";
      els.searchInput.style.display = "block";
      els.searchInput.focus();
    } else {
      els.searchInput.style.display = ""; // restore default
    }

    let sidebarBtn;
    if (tabId.startsWith("album-")) {
      sidebarBtn = document.querySelector(`.sidebar [data-tab="${tabId}"]`);
      const albumId = tabId.replace("album-", "");
      const album = state.albums[albumId];
      els.viewTitle.textContent = album ? album.name : "Album";
    } else if (tabId === "albums-tab") {
      els.viewTitle.textContent = "Albums";
      if (els.librarySegmentedControl) els.librarySegmentedControl.style.display = "none";
      if (els.aspectRatioBtn) els.aspectRatioBtn.style.display = "none";
    } else {
      sidebarBtn = document.querySelector(`.sidebar [data-tab="${tabId}"]`);
      const titles = {
        photos: "Photos",
        favorites: "Favorites",
        recents: "Recents",
        "hidden-media": "Hidden Photos",
        trash: "Trash / Recently Deleted",
        "images-only": "Images Only",
        "videos-only": "Videos Only",
        memories: "Memories",
        screenshots: "Screenshots",
        shared: "Shared Albums & Links",
        "places-map": "Places Map"
      };
      els.viewTitle.textContent = titles[tabId] || "Photos";
    }
    
    if (sidebarBtn) sidebarBtn.classList.add("active");
    renderGallery();
  }
}

function mediaUrl(item) {
  if (item.id.startsWith("mock-")) {
    return item.url;
  }
  return state.urls.get(item.id) || "";
}

// Media filtering logic based on sidebar tab
function filteredMedia() {
  const query = els.searchInput.value.trim().toLowerCase();
  let list = [...state.media];
  const tab = state.currentTab;
  
  if (tab === "photos") {
    list = list.filter(item => !item.hidden && !item.trashed);
  } else if (tab === "favorites") {
    list = list.filter(item => item.favorite && !item.hidden && !item.trashed);
  } else if (tab === "recents") {
    list = list.filter(item => !item.hidden && !item.trashed);
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (tab === "hidden-media") {
    list = list.filter(item => item.hidden && !item.trashed);
  } else if (tab === "trash") {
    list = list.filter(item => item.trashed);
  } else if (tab === "screenshots") {
    list = list.filter(item => item.screenshot && !item.hidden && !item.trashed);
  } else if (tab === "shared") {
    list = list.filter(item => item.shared && !item.hidden && !item.trashed);
  } else if (tab === "images-only") {
    list = list.filter(item => item.type === "photo" && !item.hidden && !item.trashed);
  } else if (tab === "videos-only") {
    list = list.filter(item => item.type === "video" && !item.hidden && !item.trashed);
  } else if (tab.startsWith("album-")) {
    const albumId = tab.replace("album-", "");
    const album = state.albums[albumId];
    if (album) {
      list = list.filter(item => album.mediaIds.includes(item.id) && !item.hidden && !item.trashed);
    } else {
      list = [];
    }
  } else {
    list = list.filter(item => !item.hidden && !item.trashed);
  }

  // Apply search
  if (query) {
    list = list.filter((item) => {
      // Allow searching by people tag too
      const peopleMatch = item.peopleTags ? item.peopleTags.some(p => p.toLowerCase().includes(query)) : false;
      return `${item.title} ${item.metadata?.camera || ""} ${item.metadata?.location || ""}`.toLowerCase().includes(query) || peopleMatch;
    });
  }

  // Sort by date taken/created descending (unless Recents view)
  if (tab !== "recents") {
    list.sort((a, b) => mediaDate(b) - mediaDate(a));
  }

  return list;
}

// iOS view calculation & rendering
function renderGallery() {
  const visible = filteredMedia();
  state.viewerSequence = visible.map((item) => item.id);

  // Update header count subtitle dynamically
  const countEl = document.querySelector("#headerItemCount");
  if (countEl) {
    let countText = `${visible.length} ${visible.length === 1 ? "Item" : "Items"}`;
    if (state.currentTab === "albums-tab") {
      const albumKeys = Object.keys(state.albums || {});
      const totalAlbums = albumKeys.length + 3; // includes custom categories
      countText = `${totalAlbums} ${totalAlbums === 1 ? "Album" : "Albums"}`;
    } else if (state.currentTab === "memories") {
      countText = "Memories";
    } else if (state.currentTab === "places-map") {
      const placesCount = state.media.filter(item => item.metadata?.location && !item.hidden && !item.trashed).length;
      countText = `${placesCount} Mapped ${placesCount === 1 ? "Photo" : "Photos"}`;
    }
    countEl.textContent = countText;
  }

  if (state.currentTab === "albums-tab") {
    renderIosAlbumsView();
    return;
  }
  if (state.currentTab === "memories") {
    renderMemoriesView();
    return;
  }
  if (state.currentTab === "places-map") {
    renderPlacesMapView();
    return;
  }

  if (!visible.length) {
    renderEmptyState();
    return;
  }

  // Segment by selected iOS gallery mode
  if (state.libraryMode === "all" || state.libraryMode === "days") {
    const containerWidth = getContainerWidth();
    const targetHeight = 80 + (state.gridZoom - 2) * 50;
    
    const groups = groupMediaByDate(visible);
    let html = "";
    
    groups.forEach(group => {
      const rows = buildJustifiedRowsForSection(group.items, containerWidth, targetHeight);
      const dateHeader = formatGroupDate(group.dateObj);
      const location = getGroupLocation(group.items);
      
      const slideshowBtnHtml = state.libraryMode === "days"
        ? `<button class="day-slideshow-btn" data-slideshow-day="${escapeHtml(dateHeader)}">Play Slideshow</button>`
        : "";
      
      html += `
        <div class="day-section">
          <div class="day-header">
            <div class="day-meta">
              <span class="day-date">${escapeHtml(dateHeader)}</span>
              ${location ? `<span class="day-location">${escapeHtml(location)}</span>` : ""}
            </div>
            ${slideshowBtnHtml}
          </div>
          <div class="justified-gallery-container" style="display: block; overflow: visible;">
            ${rows.map(row => renderJustifiedRow(row, containerWidth)).join("")}
          </div>
        </div>
      `;
    });
    
    els.mediaGrid.innerHTML = html + (state.currentTab === "photos" ? renderPeopleSection() : "");
    attachTileEventListeners();
    if (state.libraryMode === "days") {
      attachDaySlideshowListeners();
    }
    if (state.currentTab === "photos") {
      attachPeopleSectionListeners();
    }
  } else if (state.libraryMode === "months") {
    const monthsMap = new Map();
    visible.forEach(item => {
      const date = mediaDate(item);
      const monthKey = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(date);
      if (!monthsMap.has(monthKey)) {
        monthsMap.set(monthKey, {
          name: monthKey,
          items: [],
          firstPhoto: item
        });
      }
      monthsMap.get(monthKey).items.push(item);
    });
    
    let html = `<div class="months-container">`;
    monthsMap.forEach(month => {
      const previewUrl = mediaUrl(month.firstPhoto);
      html += `
        <div class="month-card" data-month-name="${month.name}">
          <img class="month-preview" src="${previewUrl}" alt="${month.name}" />
          <button class="month-play-btn" data-slideshow-month="${month.name}">▶</button>
          <div class="month-card-overlay">
            <h3 class="month-card-title">${month.name}</h3>
            <span class="month-card-subtitle">${month.items.length} moments</span>
          </div>
        </div>
      `;
    });
    html += `</div>`;
    els.mediaGrid.innerHTML = html;
    attachMonthCardEventListeners();
  } else if (state.libraryMode === "years") {
    const yearsMap = new Map();
    visible.forEach(item => {
      const date = mediaDate(item);
      const yearKey = String(date.getFullYear());
      if (!yearsMap.has(yearKey)) {
        yearsMap.set(yearKey, {
          year: yearKey,
          items: []
        });
      }
      yearsMap.get(yearKey).items.push(item);
    });
    
    let html = `<div class="years-container">`;
    yearsMap.forEach(yearGroup => {
      const photos = yearGroup.items.filter(item => item.type === "photo");
      const previewItem = photos.length ? photos[0] : yearGroup.items[0];
      const previewUrl = mediaUrl(previewItem);
      
      html += `
        <div class="year-card" data-year="${yearGroup.year}">
          <img class="year-preview" src="${previewUrl}" alt="${yearGroup.year}" />
          <div class="year-card-overlay">
            <h3 class="year-card-title">${yearGroup.year}</h3>
            <span class="year-card-count">${yearGroup.items.length} items</span>
          </div>
        </div>
      `;
    });
    html += `</div>`;
    els.mediaGrid.innerHTML = html;
    attachYearCardEventListeners();
  }
  if (window.lucide) window.lucide.createIcons();
}

function renderEmptyState() {
  let title = "No Media";
  let copy = "Start uploading photos or videos to construct your library.";
  
  if (state.currentTab === "favorites") {
    title = "No Favorites Yet";
    copy = "Click the heart button on any photo to add it to your Favorites.";
  } else if (state.currentTab === "hidden-media") {
    title = "No Hidden Files";
    copy = "You can hide media items to remove them from your normal library feed.";
  } else if (state.currentTab === "trash") {
    title = "Trash is Empty";
    copy = "Items you delete will appear here for temporary review.";
  } else if (state.currentTab.startsWith("album-")) {
    title = "Empty Album";
    if (currentRole().write) {
      copy = `
        <div style="margin-bottom: 16px;">Right-click or press '•••' on photos and select 'Add to Album' to fill it.</div>
        <button class="mac-btn" id="albumEmptyUploadBtn" style="background: var(--accent); color: #fff; border-color: var(--accent); font-weight: 600; padding: 8px 18px; border-radius: 6px; font-size: 0.8rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; margin: 0 auto;" type="button">
          <i data-lucide="upload" style="width: 14px; height: 14px;"></i> Upload Photos Directly
        </button>
      `;
    } else {
      copy = "Right-click or press '•••' on photos and select 'Add to Album' to fill it.";
    }
  }

  els.mediaGrid.innerHTML = `
    <article class="empty-card">
      <h3>${title}</h3>
      <p>${copy}</p>
    </article>
  `;
}

function renderGalleryTile(item) {
  const owner = state.users.find((user) => user.id === item.ownerId) || state.users[0];
  const url = mediaUrl(item);
  
  let filterStyle = "";
  if (item.adjustments) {
    const adj = item.adjustments;
    const brightnessVal = 100 + Number(adj.exposure || 0);
    const contrastVal = 100 + Number(adj.contrast || 0);
    const saturateVal = 100 + Number(adj.saturation || 0);
    const hueVal = Number(adj.warmth || 0);
    filterStyle = `style="filter: brightness(${brightnessVal}%) contrast(${contrastVal}%) saturate(${saturateVal}%) hue-rotate(${hueVal}deg);"`;
  }
  
  const preview = url
    ? item.type === "photo"
      ? `<img class="thumb" loading="lazy" decoding="async" src="${url}" alt="${escapeHtml(item.title)}" ${filterStyle} />`
      : `<video class="thumb" preload="metadata" src="${url}" muted playsinline ${filterStyle}></video>`
    : `<div class="thumb poster">${item.type === "video" ? "VIDEO" : "PHOTO"}</div>`;
    
  const heartIcon = item.favorite ? `<i data-lucide="heart" class="tile-heart-lucide"></i>` : "";
  const durationBadge = item.type === "video" ? `<span class="video-duration-badge"><i data-lucide="video" style="width: 10px; height: 10px; stroke-width: 2.5px;"></i> 0:05</span>` : "";
  
  const isSelected = state.selectedMediaIds.includes(item.id);
  const selectedClass = isSelected ? "selected" : "";
  const selectCheckbox = `<div class="tile-checkbox"></div>`;
  
  return `
    <article class="media-card gallery-tile ${selectedClass}" data-open="${item.id}" tabindex="0" aria-label="Open ${escapeHtml(item.title)}">
      ${selectCheckbox}
      ${preview}
      ${heartIcon}
      ${durationBadge}
      <div class="tile-overlay">
        <span class="profile-chip" style="border: 0; padding: 0; margin: 0;">
          ${avatarMarkup(owner)}
          <span class="profile-text" style="color: #ffffff; font-weight: 500;">${escapeHtml(owner.name)}</span>
        </span>
        <button class="card-menu-btn" title="Media Actions"><i data-lucide="ellipsis" style="width: 14px; height: 14px;"></i></button>
      </div>
    </article>
  `;
}

// Video, Tile & Curation Listeners
function attachTileEventListeners() {
  document.querySelectorAll(".gallery-tile").forEach(tile => {
    tile.addEventListener("click", (e) => {
      if (e.target.closest(".card-menu-btn")) return;
      if (e.target.closest(".tile-checkbox")) {
        e.stopPropagation();
        toggleTileSelection(tile.dataset.open);
        return;
      }
      if (state.multiSelectMode) {
        toggleTileSelection(tile.dataset.open);
        return;
      }
      openViewer(tile.dataset.open);
    });
    
    // Attach long press handler
    attachLongPressListener(tile);
    
    // Autoplay video on hover
    const video = tile.querySelector("video.thumb");
    if (video) {
      tile.addEventListener("mouseenter", () => {
        video.play().catch(() => {});
      });
      tile.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
      });
    }
    
    // Action Menu Button
    const menuBtn = tile.querySelector(".card-menu-btn");
    if (menuBtn) {
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        openContextMenu(e, tile.dataset.open, menuBtn);
      });
    }
    
    // Right click triggers macOS Context Menu
    tile.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openContextMenu(e, tile.dataset.open);
    });
  });
}

function attachDaySlideshowListeners() {
  document.querySelectorAll("[data-slideshow-day]").forEach(btn => {
    btn.addEventListener("click", () => {
      const dayKey = btn.dataset.slideshowDay;
      const dayItems = filteredMedia().filter(item => {
        const date = mediaDate(item);
        const dateKey = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
        return dateKey === dayKey;
      });
      if (dayItems.length) {
        startSlideshow(dayItems);
      }
    });
  });
}

function attachMonthCardEventListeners() {
  document.querySelectorAll(".month-card").forEach(card => {
    const name = card.dataset.monthName;
    
    card.addEventListener("click", (e) => {
      if (e.target.closest(".month-play-btn")) return;
      // Zoom to days view
      state.libraryMode = "days";
      const daysBtn = document.querySelector('[data-library="days"]');
      if (daysBtn) {
        document.querySelectorAll("#librarySegmentedControl button").forEach(b => b.classList.remove("active"));
        daysBtn.classList.add("active");
      }
      renderGallery();
    });
    
    const playBtn = card.querySelector(".month-play-btn");
    if (playBtn) {
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const monthItems = filteredMedia().filter(item => {
          const date = mediaDate(item);
          const monthKey = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(date);
          return monthKey === name;
        });
        if (monthItems.length) {
          startSlideshow(monthItems);
        }
      });
    }
  });
}

function attachYearCardEventListeners() {
  document.querySelectorAll(".year-card").forEach(card => {
    const year = card.dataset.year;
    const yearItems = filteredMedia().filter(item => String(mediaDate(item).getFullYear()) === year);
    if (!yearItems.length) return;
    
    const previewImg = card.querySelector(".year-preview");
    
    // High-fidelity iOS scrubbing
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const pct = Math.max(0, Math.min(1, x / rect.width));
      const idx = Math.min(yearItems.length - 1, Math.floor(pct * yearItems.length));
      const target = yearItems[idx];
      if (target) {
        previewImg.src = mediaUrl(target);
      }
    });
    
    card.addEventListener("mouseleave", () => {
      const photos = yearItems.filter(item => item.type === "photo");
      const defaultItem = photos.length ? photos[0] : yearItems[0];
      previewImg.src = mediaUrl(defaultItem);
    });
    
    card.addEventListener("click", () => {
      state.libraryMode = "months";
      const monthsBtn = document.querySelector('[data-library="months"]');
      if (monthsBtn) {
        document.querySelectorAll("#librarySegmentedControl button").forEach(b => b.classList.remove("active"));
        monthsBtn.classList.add("active");
      }
      renderGallery();
    });
  });
}

// custom macOS Context Menu
function openContextMenu(e, itemId, anchorEl = null) {
  // Clear any open context menus
  closeContextMenu();
  
  const item = state.media.find(m => m.id === itemId);
  if (!item) return;
  
  const menu = document.createElement("div");
  menu.className = "context-menu";
  
  const isHeart = item.favorite ? "Unfavorite" : "Favorite";
  const isHide = item.hidden ? "Unhide" : "Hide";
  
  const hasWrite = currentRole().write;
  let menuHtml = `
    <div class="context-menu-item" data-action="open"><b>Quick Look</b></div>
    <div class="context-menu-item" data-action="share">Share Link</div>
  `;
  
  if (hasWrite) {
    menuHtml += `
      <div class="context-menu-separator"></div>
      <div class="context-menu-item" data-action="favorite">${isHeart}</div>
      <div class="context-menu-item" data-action="hide">${isHide}</div>
    `;
    
    // Custom Albums membership options
    const albumsArray = Object.entries(state.albums);
    if (albumsArray.length > 0 && !item.trashed) {
      menuHtml += `
        <div class="context-menu-separator"></div>
        <div style="padding: 5px 12px 2px 12px; font-size: 0.65rem; color: var(--muted); font-weight: 700; text-transform: uppercase;">Albums</div>
      `;
      albumsArray.forEach(([id, album]) => {
        const inAlbum = album.mediaIds.includes(itemId);
        menuHtml += `
          <div class="context-menu-item" data-action="toggle-album" data-album-id="${id}">
            <span>${inAlbum ? "✓ " : ""}${escapeHtml(album.name)}</span>
          </div>
        `;
      });
    }
    
    menuHtml += `<div class="context-menu-separator"></div>`;
    
    if (item.trashed) {
      menuHtml += `
        <div class="context-menu-item" data-action="restore">Restore to Library</div>
        <div class="context-menu-item danger" data-action="delete-permanent">Delete Permanently</div>
      `;
    } else {
      menuHtml += `
        <div class="context-menu-item danger" data-action="delete">🗑️ Delete</div>
      `;
    }
  }
  
  menu.innerHTML = menuHtml;
  document.body.appendChild(menu);
  
  // Position menu
  let x = e.clientX;
  let y = e.clientY;
  
  if (anchorEl) {
    const rect = anchorEl.getBoundingClientRect();
    x = rect.left;
    y = rect.bottom + 5;
  }
  
  // Keep menu in boundary
  if (x + menu.offsetWidth > window.innerWidth) x = window.innerWidth - menu.offsetWidth - 10;
  if (y + menu.offsetHeight > window.innerHeight) y = window.innerHeight - menu.offsetHeight - 10;
  
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
  
  // Handle action click
  menu.addEventListener("click", (evt) => {
    const target = evt.target.closest(".context-menu-item");
    if (!target) return;
    
    const action = target.dataset.action;
    const albumId = target.dataset.albumId;
    
    if (action === "open") {
      openViewer(itemId);
    } else if (action === "share") {
      const shareUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + "?media=" + itemId;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Link copied to clipboard!");
      }).catch(() => {
        alert("Failed to copy link: " + shareUrl);
      });
    } else if (action === "favorite") {
      item.favorite = !item.favorite;
      save();
      renderGallery();
    } else if (action === "hide") {
      item.hidden = !item.hidden;
      save();
      renderGallery();
    } else if (action === "toggle-album") {
      const album = state.albums[albumId];
      if (album.mediaIds.includes(itemId)) {
        album.mediaIds = album.mediaIds.filter(id => id !== itemId);
      } else {
        album.mediaIds.push(itemId);
      }
      save();
      renderSidebarAlbums();
      renderGallery();
    } else if (action === "delete") {
      item.trashed = true;
      save();
      renderSidebarAlbums();
      renderGallery();
    } else if (action === "restore") {
      item.trashed = false;
      save();
      renderSidebarAlbums();
      renderGallery();
    } else if (action === "delete-permanent") {
      if (confirm("Are you sure you want to permanently delete this media?")) {
        state.media = state.media.filter(m => m.id !== itemId);
        save();
        renderGallery();
      }
    }
    closeContextMenu();
  });
  
  // Close menu on click outside
  window.setTimeout(() => {
    document.addEventListener("click", closeMenuOnOutsideClick);
  }, 10);
}

function closeMenuOnOutsideClick(evt) {
  if (!evt.target.closest(".context-menu")) {
    closeContextMenu();
  }
}

function closeContextMenu() {
  const existing = document.querySelector(".context-menu");
  if (existing) existing.remove();
  document.removeEventListener("click", closeMenuOnOutsideClick);
}

// Sidebar Album Rendering
function renderSidebarAlbums() {
  const container = document.querySelector("#sidebarAlbumsList");
  if (!container) return;
  
  const albumsArray = Object.entries(state.albums);
  if (!albumsArray.length) {
    container.innerHTML = `<div style="padding: 6px 12px; font-size: 0.8rem; color: var(--muted); font-style: italic;">No albums</div>`;
    return;
  }
  
  container.innerHTML = albumsArray.map(([id, album]) => {
    // Find first photo in the album to use as cover thumbnail
    let thumbnailHtml = `<i data-lucide="folder" class="icon" style="color: var(--muted); opacity: 0.8;"></i>`;
    if (album.mediaIds.length > 0) {
      const firstMediaId = album.mediaIds[0];
      const firstMedia = state.media.find(m => m.id === firstMediaId);
      if (firstMedia) {
        const url = mediaUrl(firstMedia);
        if (url) {
          thumbnailHtml = `<img src="${url}" style="width: 20px; height: 20px; object-fit: cover; border-radius: 5px; margin-right: 2px;" class="icon" />`;
        }
      }
    }
    return `
      <button class="nav-button" data-tab="album-${id}" type="button" style="padding-left: 14px;">
        ${thumbnailHtml}
        <span style="flex: 1; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${escapeHtml(album.name)}</span>
        <span style="font-size: 0.72rem; color: var(--muted);">${album.mediaIds.length}</span>
      </button>
    `;
  }).join("");
  
  // Attach navigation
  container.querySelectorAll(".nav-button").forEach(btn => {
    btn.addEventListener("click", () => {
      navigateToTab(btn.dataset.tab);
    });
  });
  if (window.lucide) window.lucide.createIcons();
}

function currentViewerIndex() {
  return state.viewerSequence.indexOf(state.currentMediaId);
}

// ═══ Apple Photos Physics Animation Engines ═══

let viewerSpring = null;

function getViewerBgRgb() {
  return state.theme === "light" ? "255, 255, 255" : "7, 8, 10";
}

function setViewerChromeOpacity(opacity) {
  const elements = [
    document.querySelector(".viewer-topbar"),
    document.querySelector("#viewerBottomBar"),
    els.viewerPrev,
    els.viewerNext,
    els.viewerFilmstrip,
    els.infoPanel
  ];
  elements.forEach(el => {
    if (el) {
      el.style.transition = "opacity 0.2s ease";
      el.style.opacity = String(opacity);
      el.style.pointerEvents = opacity === 0 ? "none" : "";
    }
  });
}

function openViewerWithPhysics(id, tile, mediaEl, item) {
  if (viewerSpring) viewerSpring.stop();
  
  const rect = tile.getBoundingClientRect();
  const viewerWidth = window.innerWidth;
  const viewerHeight = window.innerHeight;
  
  const aspect = getAspectRatio(item);
  let targetW = viewerWidth;
  let targetH = viewerWidth / aspect;
  if (targetH > viewerHeight - 120) {
    targetH = viewerHeight - 120;
    targetW = targetH * aspect;
  }
  
  const scaleX = rect.width / targetW;
  const scaleY = rect.height / targetH;
  const startScale = Math.max(scaleX, scaleY);
  const startDx = rect.left - (viewerWidth - rect.width) / 2;
  const startDxCorrected = startDx;
  const startDy = rect.top - (viewerHeight - rect.height) / 2;
  
  els.viewerDialog.showModal();
  initViewerControlsHide();
  els.viewerContent.classList.add("viewer-physics-active");
  
  mediaEl.style.transform = `translate3d(${startDxCorrected}px, ${startDy}px, 0) scale(${startScale}) rotate(${state.viewerRotation}deg)`;
  mediaEl.style.opacity = "0.4";
  els.viewerDialog.style.backgroundColor = `rgba(${getViewerBgRgb()}, 0)`;
  els.viewerDialog.style.backdropFilter = "blur(0px)";
  
  setViewerChromeOpacity(0);
  
  viewerSpring = new SpringSolver({
    mass: 1,
    stiffness: 160,
    damping: 18,
    initialPosition: 0,
    target: 1,
    onUpdate: (x) => {
      const currentScale = lerp(startScale, 1, x);
      const currentDx = lerp(startDxCorrected, 0, x);
      const currentDy = lerp(startDy, 0, x);
      const currentOpacity = lerp(0.4, 1, x);
      
      mediaEl.style.transform = `translate3d(${currentDx}px, ${currentDy}px, 0) scale(${currentScale}) rotate(${state.viewerRotation}deg)`;
      mediaEl.style.opacity = currentOpacity;
      
      const bgOpacity = lerp(0, 0.95, x);
      const blurAmount = lerp(0, 40, x);
      els.viewerDialog.style.backgroundColor = `rgba(${getViewerBgRgb()}, ${bgOpacity})`;
      els.viewerDialog.style.backdropFilter = `blur(${blurAmount}px)`;
    },
    onComplete: () => {
      mediaEl.style.transform = `rotate(${state.viewerRotation}deg)`;
      mediaEl.style.opacity = "";
      els.viewerDialog.style.backgroundColor = "";
      els.viewerDialog.style.backdropFilter = "";
      setViewerChromeOpacity(1);
      els.viewerContent.classList.remove("viewer-physics-active");
    }
  });
  viewerSpring.start();
}

function closeViewerWithPhysics(velocityY = 0) {
  if (state.slideshowTimer) {
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
  }
  
  const id = state.currentMediaId;
  const tile = document.querySelector(`.gallery-tile[data-open="${id}"]`);
  const mediaEl = els.viewerContent.querySelector("img, video, .custom-video-player");
  const video = els.viewerContent.querySelector("video");
  if (video) video.pause();
  
  if (!tile || !mediaEl) {
    els.viewerDialog.close();
    return;
  }
  
  if (viewerSpring) viewerSpring.stop();
  
  const rect = tile.getBoundingClientRect();
  const viewerWidth = window.innerWidth;
  const viewerHeight = window.innerHeight;
  
  const item = state.media.find(m => m.id === id);
  const aspect = getAspectRatio(item);
  
  let targetW = viewerWidth;
  let targetH = viewerWidth / aspect;
  if (targetH > viewerHeight - 120) {
    targetH = viewerHeight - 120;
    targetW = targetH * aspect;
  }
  
  const scaleX = rect.width / targetW;
  const scaleY = rect.height / targetH;
  const endScale = Math.max(scaleX, scaleY);
  const endDx = rect.left - (viewerWidth - rect.width) / 2;
  const endDy = rect.top - (viewerHeight - rect.height) / 2;
  
  let startDx = 0;
  let startDy = 0;
  let startScale = 1;
  
  const transformStr = mediaEl.style.transform;
  const translateMatch = transformStr.match(/translate3d\(([^,]+)px,\s*([^,]+)px,\s*([^)]+)px\)/);
  if (translateMatch) {
    startDx = parseFloat(translateMatch[1]);
    startDy = parseFloat(translateMatch[2]);
  }
  const scaleMatch = transformStr.match(/scale\(([^)]+)\)/);
  if (scaleMatch) {
    startScale = parseFloat(scaleMatch[1]);
  }
  
  setViewerChromeOpacity(0);
  els.viewerContent.classList.add("viewer-physics-active");
  
  const initialV = endDy !== 0 ? (velocityY / endDy) : 0;
  
  viewerSpring = new SpringSolver({
    mass: 1,
    stiffness: 150,
    damping: 16,
    initialPosition: 1,
    initialVelocity: initialV,
    target: 0,
    onUpdate: (x) => {
      const currentScale = lerp(endScale, startScale, x);
      const currentDx = lerp(endDx, startDx, x);
      const currentDy = lerp(endDy, startDy, x);
      const currentOpacity = lerp(0.2, 1, x);
      
      mediaEl.style.transform = `translate3d(${currentDx}px, ${currentDy}px, 0) scale(${currentScale}) rotate(${state.viewerRotation}deg)`;
      mediaEl.style.opacity = currentOpacity;
      
      const bgOpacity = lerp(0, 0.95, x);
      const blurAmount = lerp(0, 40, x);
      els.viewerDialog.style.backgroundColor = `rgba(${getViewerBgRgb()}, ${bgOpacity})`;
      els.viewerDialog.style.backdropFilter = `blur(${blurAmount}px)`;
    },
    onComplete: () => {
      els.viewerDialog.close();
      mediaEl.style.transform = "";
      mediaEl.style.opacity = "";
      els.viewerDialog.style.backgroundColor = "";
      els.viewerDialog.style.backdropFilter = "";
      setViewerChromeOpacity(1);
      els.viewerContent.classList.remove("viewer-physics-active");
    }
  });
  viewerSpring.start();
}

function snapViewerBack(startDx, startDy, startScale, releaseVx, releaseVy) {
  if (viewerSpring) viewerSpring.stop();
  
  const mediaEl = els.viewerContent.querySelector("img, video, .custom-video-player");
  if (!mediaEl) return;
  
  els.viewerContent.classList.add("viewer-physics-active");
  
  viewerSpring = new SpringSolver({
    mass: 1,
    stiffness: 180,
    damping: 15,
    initialPosition: 0,
    target: 1,
    onUpdate: (x) => {
      const currentDx = lerp(startDx, 0, x);
      const currentDy = lerp(startDy, 0, x);
      const currentScale = lerp(startScale, 1, x);
      
      mediaEl.style.transform = `translate3d(${currentDx}px, ${currentDy}px, 0) scale(${currentScale}) rotate(${state.viewerRotation}deg)`;
      
      const currentDyRatio = Math.max(0, currentDy / 800);
      const bgOpacity = Math.max(0.2, 0.95 - currentDyRatio);
      const blurAmount = Math.max(10, 40 - currentDyRatio * 40);
      els.viewerDialog.style.backgroundColor = `rgba(${getViewerBgRgb()}, ${bgOpacity})`;
      els.viewerDialog.style.backdropFilter = `blur(${blurAmount}px)`;
    },
    onComplete: () => {
      mediaEl.style.transform = `rotate(${state.viewerRotation}deg)`;
      els.viewerDialog.style.backgroundColor = "";
      els.viewerDialog.style.backdropFilter = "";
      els.viewerContent.classList.remove("viewer-physics-active");
    }
  });
  viewerSpring.start();
}

// macOS Quick Look Lighbox Viewer
function applyImageAdjustments(item) {
  const adj = item.adjustments || { exposure: 0, contrast: 0, saturation: 0, warmth: 0 };
  const mediaEl = els.viewerContent.querySelector("img, video");
  if (mediaEl) {
    const brightnessVal = 100 + Number(adj.exposure || 0);
    const contrastVal = 100 + Number(adj.contrast || 0);
    const saturateVal = 100 + Number(adj.saturation || 0);
    const hueVal = Number(adj.warmth || 0);
    mediaEl.style.filter = `brightness(${brightnessVal}%) contrast(${contrastVal}%) saturate(${saturateVal}%) hue-rotate(${hueVal}deg)`;
  }
}

function openViewer(id, direction = 0) {
  const item = state.media.find((media) => media.id === id);
  if (!item) return;
  
  state.currentMediaId = id;
  if (!state.viewerSequence.length || !state.viewerSequence.includes(id)) {
    state.viewerSequence = filteredMedia().map((media) => media.id);
  }
  
  const index = Math.max(0, currentViewerIndex());
  const owner = state.users.find((user) => user.id === item.ownerId) || currentUser();
  const url = mediaUrl(item);
  
  els.viewerContent.dataset.direction = String(direction);
  els.viewerContent.innerHTML = url
    ? item.type === "video"
      ? `
        <div class="custom-video-player" id="customVideoPlayer">
          <video src="${url}" playsinline></video>
          
          <!-- Mobile Overlay Play/Pause Button -->
          <div class="video-mobile-play-overlay" id="videoMobilePlayOverlay">
            <div class="play-icon"><i data-lucide="play" style="width: 24px; height: 24px;"></i></div>
          </div>
          
          <!-- Custom controls bar -->
          <div class="video-controls-bar" id="videoControlsBar">
            <button class="video-control-btn" id="videoPlayPauseBtn" title="Play/Pause"><i data-lucide="play"></i></button>
            <span class="video-time" id="videoCurrentTime">0:00</span>
            <input type="range" class="video-scrubber" id="videoScrubber" min="0" max="100" value="0" />
            <span class="video-time" id="videoDuration">0:00</span>
            <button class="video-control-btn" id="videoMuteBtn" title="Mute/Unmute"><i data-lucide="volume-2"></i></button>
            <input type="range" class="volume-slider" id="videoVolume" min="0" max="1" step="0.05" value="1" />
            <button class="video-control-btn" id="videoFullscreenBtn" title="Fullscreen"><i data-lucide="maximize"></i></button>
          </div>
        </div>
      `
      : `<img draggable="false" src="${url}" alt="${escapeHtml(item.title)}" />`
    : `<div class="thumb poster" style="height:60vh">${item.type.toUpperCase()}</div>`;
    
  if (direction === 0) {
    const tile = document.querySelector(`.gallery-tile[data-open="${id}"]`);
    const mediaEl = els.viewerContent.querySelector("img, video, .custom-video-player");
    if (tile && mediaEl) {
      openViewerWithPhysics(id, tile, mediaEl, item);
    } else {
      els.viewerDialog.showModal();
      initViewerControlsHide();
    }
  }

  if (item.type === "video") {
    window.setTimeout(setupCustomVideoPlayer, 10);
  }
  
  // Set video volume if video player loads
  if (item.type === "video" && state.ccVolume !== undefined) {
    window.setTimeout(() => {
      const videoEl = els.viewerContent.querySelector("video");
      if (videoEl) videoEl.volume = state.ccVolume / 100;
    }, 20);
  }
    
  els.viewerDialog.classList.remove("info-open");
  
  // Close adjust panel on open new media
  const adjPanel = document.querySelector("#adjustPanel");
  if (adjPanel) {
    adjPanel.classList.add("hidden");
    const adjustToggleBtn = document.querySelector("#viewerAdjustToggleBtn");
    if (adjustToggleBtn) adjustToggleBtn.style.color = "";
  }
  
  els.infoPanel.innerHTML = renderInfoPanel(item, owner);
  
  // Format creation date for topbar capsule
  const dateObj = new Date(item.createdAt);
  const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" });
  const timeStr = dateObj.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  
  const dayEl = document.querySelector("#viewerDateDay");
  const timeEl = document.querySelector("#viewerDateTime");
  
  // Use custom title if it exists and is not a mock ID or UUID
  const hasCustomTitle = item.title && item.title.trim().length > 0 && 
                         !item.title.startsWith("mock-") && 
                         !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.title);
  const displayName = hasCustomTitle ? item.title : dayName;
  
  if (dayEl) dayEl.textContent = displayName;
  if (timeEl) timeEl.textContent = timeStr;
  
  // Handle badges
  const isRaw = item.fileName && item.fileName.toLowerCase().endsWith(".raw") || item.title.toLowerCase().includes("raw") || item.id === "mock-1";
  const rawBadge = document.querySelector("#viewerBadgeRaw");
  if (rawBadge) rawBadge.style.display = isRaw ? "block" : "none";
  
  const liveBadge = document.querySelector("#viewerBadgeLive");
  if (liveBadge) liveBadge.style.display = (item.type === "photo" && !isRaw) ? "flex" : "none";
  
  // Render bottom bar actions dynamically
  const bottomBar = document.querySelector("#viewerBottomBar");
  const hasWrite = currentRole().write;
  
  if (bottomBar) {
    if (item.trashed) {
      bottomBar.innerHTML = `
        <button class="viewer-dropdown-item restore-txt" id="viewerRestoreBtn" style="color: var(--green); font-weight: 600; justify-content: center;" type="button">
          <i data-lucide="undo-2"></i> Restore to Library
        </button>
        <button class="viewer-dropdown-item delete-perm-txt" id="viewerDeletePermBtn" style="color: var(--red); font-weight: 600; justify-content: center;" type="button">
          <i data-lucide="trash-2"></i> Delete Permanently
        </button>
      `;
    } else {
      bottomBar.innerHTML = `
        <!-- Share button (Left) -->
        <button class="viewer-round-btn" id="viewerShareBtn" title="Share Link" aria-label="Share Link">
          <i data-lucide="share"></i>
        </button>
        
        <!-- Central capsule (Heart, Info, Adjust) -->
        <div class="viewer-central-capsule">
          <button class="viewer-capsule-btn" id="viewerFavoriteBtn" title="Favorite">
            <i data-lucide="heart" style="${item.favorite ? 'fill: #ff3b30; stroke: #ff3b30;' : ''}"></i>
          </button>
          <button class="viewer-capsule-btn" id="viewerInfoToggleBtn" title="Info">
            <i data-lucide="info"></i>
          </button>
          <button class="viewer-capsule-btn" id="viewerAdjustToggleBtn" title="Adjust">
            <i data-lucide="sliders"></i>
          </button>
        </div>

        <!-- Trash button (Right) -->
        <button class="viewer-round-btn danger" id="viewerDeleteBtn" title="Move to Trash" aria-label="Delete">
          <i data-lucide="trash-2"></i>
        </button>
      `;
      
      // Hide write-restricted bottom options
      const favBtn = bottomBar.querySelector("#viewerFavoriteBtn");
      const adjBtn = bottomBar.querySelector("#viewerAdjustToggleBtn");
      const delBtn = bottomBar.querySelector("#viewerDeleteBtn");
      
      if (favBtn) favBtn.style.display = hasWrite ? "" : "none";
      if (adjBtn) adjBtn.style.display = hasWrite ? "" : "none";
      if (delBtn) delBtn.style.display = hasWrite ? "" : "none";
      
      if (item.favorite && favBtn) {
        favBtn.style.color = "#ff3b30";
      }
    }
  }
  
  // Render dropdown items dynamically
  const dropdown = document.querySelector("#viewerActionsDropdown");
  if (dropdown) {
    const slideshowIcon = state.slideshowTimer ? "pause" : "play";
    const slideshowLabel = state.slideshowTimer ? "Pause Slideshow" : "Play Slideshow";
    const hideIcon = item.hidden ? "eye" : "eye-off";
    const hideLabel = item.hidden ? "Unhide Photo" : "Hide Photo";
    const downloadHtml = currentRole().download 
      ? `<button class="viewer-dropdown-item" data-download="${item.id}"><i data-lucide="download"></i> <span>Download Original</span></button>` 
      : "";
    const writeActionsHtml = hasWrite 
      ? `<button class="viewer-dropdown-item" id="viewerRotateBtn"><i data-lucide="rotate-cw"></i> <span>Rotate 90°</span></button>
         <button class="viewer-dropdown-item" id="viewerHideBtn"><i data-lucide="${hideIcon}"></i> <span>${hideLabel}</span></button>`
      : "";
      
    let albumsHtml = "";
    const customAlbums = Object.entries(state.albums || {});
    if (customAlbums.length > 0 && hasWrite) {
      albumsHtml = `
        <div class="viewer-dropdown-divider" style="height: 1px; background: var(--sep); margin: 6px 0;"></div>
        <div class="viewer-dropdown-header" style="font-size: 0.65rem; color: var(--muted); font-weight: 700; text-transform: uppercase; padding: 4px 12px 2px 12px; letter-spacing: 0.05em; opacity: 0.7;">Albums</div>
      `;
      customAlbums.forEach(([albumId, album]) => {
        const inAlbum = album.mediaIds.includes(item.id);
        const checkIcon = inAlbum ? "check-square" : "square";
        albumsHtml += `
          <button class="viewer-dropdown-item viewer-toggle-album-btn" data-album-id="${albumId}" type="button">
            <i data-lucide="${checkIcon}"></i>
            <span>${escapeHtml(album.name)}</span>
          </button>
        `;
      });
    }
      
    dropdown.innerHTML = `
      <button class="viewer-dropdown-item" id="viewerSlideshowBtn"><i data-lucide="${slideshowIcon}"></i> <span>${slideshowLabel}</span></button>
      ${writeActionsHtml}
      ${downloadHtml}
      ${albumsHtml}
    `;
  }
  
  // Initialize and apply photo adjustments
  const adj = item.adjustments || { exposure: 0, contrast: 0, saturation: 0, warmth: 0 };
  item.adjustments = adj;
  
  const slExposure = document.querySelector("#adjExposure");
  const slContrast = document.querySelector("#adjContrast");
  const slSaturation = document.querySelector("#adjSaturation");
  const slWarmth = document.querySelector("#adjWarmth");
  
  const lblExposure = document.querySelector("#adjExposureVal");
  const lblContrast = document.querySelector("#adjContrastVal");
  const lblSaturation = document.querySelector("#adjSaturationVal");
  const lblWarmth = document.querySelector("#adjWarmthVal");
  
  if (slExposure && lblExposure) {
    slExposure.value = adj.exposure;
    lblExposure.textContent = (adj.exposure > 0 ? "+" : "") + adj.exposure;
  }
  if (slContrast && lblContrast) {
    slContrast.value = adj.contrast;
    lblContrast.textContent = (adj.contrast > 0 ? "+" : "") + adj.contrast;
  }
  if (slSaturation && lblSaturation) {
    slSaturation.value = adj.saturation;
    lblSaturation.textContent = (adj.saturation > 0 ? "+" : "") + adj.saturation;
  }
  if (slWarmth && lblWarmth) {
    slWarmth.value = adj.warmth;
    lblWarmth.textContent = (adj.warmth > 0 ? "+" : "") + adj.warmth;
  }
  
  applyImageAdjustments(item);
  
  // Re-bind adjustments inputs oninput
  const slidersList = [
    { el: slExposure, key: "exposure", lbl: lblExposure },
    { el: slContrast, key: "contrast", lbl: lblContrast },
    { el: slSaturation, key: "saturation", lbl: lblSaturation },
    { el: slWarmth, key: "warmth", lbl: lblWarmth }
  ];
  
  slidersList.forEach(slider => {
    if (slider.el) {
      slider.el.oninput = (e) => {
        const val = Number(e.target.value);
        item.adjustments[slider.key] = val;
        if (slider.lbl) slider.lbl.textContent = (val > 0 ? "+" : "") + val;
        applyImageAdjustments(item);
      };
      slider.el.onchange = () => {
        save();
      };
    }
  });
  
  const resetBtn = document.querySelector("#adjustResetBtn");
  if (resetBtn) {
    resetBtn.onclick = () => {
      item.adjustments = { exposure: 0, contrast: 0, saturation: 0, warmth: 0 };
      if (slExposure) slExposure.value = 0;
      if (slContrast) slContrast.value = 0;
      if (slSaturation) slSaturation.value = 0;
      if (slWarmth) slWarmth.value = 0;
      
      if (lblExposure) lblExposure.textContent = "0";
      if (lblContrast) lblContrast.textContent = "0";
      if (lblSaturation) lblSaturation.textContent = "0";
      if (lblWarmth) lblWarmth.textContent = "0";
      
      applyImageAdjustments(item);
      save();
    };
  }
  
  renderFilmstrip();
  updateViewerNav();
  attachViewerActionsListeners(item);
  
  if (!els.viewerDialog.open) {
    els.viewerDialog.showModal();
    initViewerControlsHide();
  }
  if (window.lucide) window.lucide.createIcons();
}

// Auto-hide viewer controls after 3s of inactivity
let _viewerHideTimer = null;

function initViewerControlsHide() {
  const dialog = els.viewerDialog;
  
  function showViewerControls() {
    dialog.classList.remove('controls-hidden');
    clearTimeout(_viewerHideTimer);
    _viewerHideTimer = setTimeout(() => {
      // Only hide if a photo (not video) is showing
      if (!els.viewerContent.querySelector('video')) {
        dialog.classList.add('controls-hidden');
      }
    }, 3000);
  }
  
  dialog.addEventListener('mousemove', showViewerControls, { passive: true });
  dialog.addEventListener('touchstart', showViewerControls, { passive: true });
  dialog.addEventListener('click', showViewerControls, { passive: true });
  
  showViewerControls();
}

function setupCustomVideoPlayer() {
  const container = document.querySelector("#customVideoPlayer");
  if (!container) return;
  
  const video = container.querySelector("video");
  const playPauseBtn = container.querySelector("#videoPlayPauseBtn");
  const mobilePlayOverlay = container.querySelector("#videoMobilePlayOverlay");
  const playIcon = mobilePlayOverlay?.querySelector(".play-icon");
  const scrubber = container.querySelector("#videoScrubber");
  const currentTimeTxt = container.querySelector("#videoCurrentTime");
  const durationTxt = container.querySelector("#videoDuration");
  const muteBtn = container.querySelector("#videoMuteBtn");
  const volumeSlider = container.querySelector("#videoVolume");
  const fullscreenBtn = container.querySelector("#videoFullscreenBtn");
  const controlsBar = container.querySelector("#videoControlsBar");
  
  let fadeTimer = null;
  let scrubberRaf = null;
  
  function formatTime(secs) {
    if (isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }
  
  function updatePlayIcons() {
    const isPaused = video.paused;
    playPauseBtn.innerHTML = isPaused ? `<i data-lucide="play"></i>` : `<i data-lucide="pause"></i>`;
    if (playIcon) {
      playIcon.innerHTML = isPaused ? `<i data-lucide="play" style="width: 24px; height: 24px;"></i>` : `<i data-lucide="pause" style="width: 24px; height: 24px;"></i>`;
    }
    if (window.lucide) window.lucide.createIcons();
  }
  
  function updateMuteIcon() {
    const isMuted = video.muted || video.volume === 0;
    let iconName = "volume-2";
    if (isMuted) iconName = "volume-x";
    else if (video.volume < 0.5) iconName = "volume-1";
    muteBtn.innerHTML = `<i data-lucide="${iconName}"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }
  
  function updateVolumeSliderFill() {
    if (!volumeSlider) return;
    const progress = volumeSlider.value * 100;
    volumeSlider.style.setProperty('--value', progress + '%');
  }
  
  function updateScrubberFill() {
    if (!video.duration || !scrubber) return;
    
    // Confine playback to trimmer selection
    if (state.trimStart !== undefined && video.currentTime < state.trimStart) {
      video.currentTime = state.trimStart;
    }
    if (state.trimEnd !== undefined && video.currentTime >= state.trimEnd) {
      video.currentTime = state.trimStart;
    }

    const progress = (video.currentTime / video.duration) * 100;
    scrubber.value = progress;
    scrubber.style.setProperty('--value', progress + '%');
    if (currentTimeTxt) {
      currentTimeTxt.textContent = formatTime(video.currentTime);
    }
  }
  
  // 60 FPS Scrubber progress updates loop
  function startScrubberLoop() {
    if (!scrubberRaf) {
      updateScrubberLoop();
    }
  }
  
  function stopScrubberLoop() {
    if (scrubberRaf) {
      cancelAnimationFrame(scrubberRaf);
      scrubberRaf = null;
    }
  }
  
  function updateScrubberLoop() {
    updateScrubberFill();
    if (!video.paused && !video.ended) {
      scrubberRaf = requestAnimationFrame(updateScrubberLoop);
    } else {
      scrubberRaf = null;
    }
  }
  
  function togglePlay() {
    if (video.paused) {
      video.play().catch(() => {});
      if (mobilePlayOverlay) mobilePlayOverlay.classList.add("playing");
      resetFadeTimer();
    } else {
      video.pause();
      if (mobilePlayOverlay) mobilePlayOverlay.classList.remove("playing");
      showControls();
    }
  }
  
  video.addEventListener("play", () => {
    updatePlayIcons();
    startScrubberLoop();
  });
  video.addEventListener("pause", () => {
    updatePlayIcons();
    stopScrubberLoop();
  });
  video.addEventListener("ended", () => {
    updatePlayIcons();
    stopScrubberLoop();
  });
  
  // Use once: true to prevent canplay event loop recursion during seeks and pause events
  video.addEventListener("canplay", () => {
    video.play().then(() => {
      if (mobilePlayOverlay) mobilePlayOverlay.classList.add("playing");
      resetFadeTimer();
    }).catch(() => {});
  }, { once: true });
  
  playPauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePlay();
  });
  mobilePlayOverlay?.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePlay();
  });
  video.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePlay();
  });
  
  if (scrubber) {
    scrubber.addEventListener("input", (e) => {
      e.stopPropagation();
      const time = (scrubber.value / 100) * video.duration;
      let targetTime = time;
      if (state.trimStart !== undefined && targetTime < state.trimStart) targetTime = state.trimStart;
      if (state.trimEnd !== undefined && targetTime > state.trimEnd) targetTime = state.trimEnd;
      
      video.currentTime = targetTime;
      updateScrubberFill();
      resetFadeTimer();
    });
  }
  
  video.addEventListener("loadedmetadata", () => {
    if (durationTxt) {
      durationTxt.textContent = formatTime(video.duration);
    }
    updateScrubberFill();
    updateVolumeSliderFill();
  });
  
  muteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    video.muted = !video.muted;
    updateMuteIcon();
    resetFadeTimer();
  });
  
  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      e.stopPropagation();
      video.volume = e.target.value;
      video.muted = video.volume === 0;
      updateMuteIcon();
      updateVolumeSliderFill();
      resetFadeTimer();
    });
  }
  
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (container.requestFullscreen) {
        if (!document.fullscreenElement) {
          container.requestFullscreen().catch(() => {
            video.requestFullscreen().catch(() => {});
          });
        } else {
          document.exitFullscreen().catch(() => {});
        }
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    });
  }
  
  function updateFullscreenIcon() {
    if (!fullscreenBtn) return;
    const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement);
    fullscreenBtn.innerHTML = isFS ? `<i data-lucide="minimize"></i>` : `<i data-lucide="maximize"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }
  
  container.addEventListener("fullscreenchange", updateFullscreenIcon);
  container.addEventListener("webkitfullscreenchange", updateFullscreenIcon);
  
  function showControls() {
    controlsBar.classList.remove("fade-out");
    if (mobilePlayOverlay) mobilePlayOverlay.classList.remove("playing");
    document.body.style.cursor = "default";
  }
  
  function hideControls() {
    if (!video.paused && !video.ended) {
      controlsBar.classList.add("fade-out");
      if (mobilePlayOverlay) mobilePlayOverlay.classList.add("playing");
      document.body.style.cursor = "none";
    }
  }
  
  function resetFadeTimer() {
    showControls();
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(hideControls, 2500);
  }
  
  container.addEventListener("mousemove", resetFadeTimer);
  container.addEventListener("touchstart", resetFadeTimer);
  
  // Block all mouse, touch, and pointer events on the controls bar from bubbling to parent (which causes swipe actions or dismissal)
  const stopEventProp = (e) => {
    e.stopPropagation();
  };
  [
    "click", "mousedown", "mouseup", "mousemove", 
    "touchstart", "touchend", "touchmove", 
    "pointerdown", "pointerup", "pointermove", "contextmenu"
  ].forEach((evtName) => {
    controlsBar.addEventListener(evtName, stopEventProp);
  });
  
  // Cleanup RAF loop when video player element is removed/destroyed
  const observer = new MutationObserver((mutations) => {
    if (!document.body.contains(container)) {
      stopScrubberLoop();
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  
  resetFadeTimer();
  updatePlayIcons();
  updateMuteIcon();
  updateFullscreenIcon();
  
  if (!video.paused) {
    startScrubberLoop();
  }
}

function startSlideshow(itemsSequence = null) {
  if (state.slideshowTimer) {
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
  }
  
  const seq = itemsSequence ? itemsSequence.map(i => i.id) : filteredMedia().map(i => i.id);
  if (!seq.length) return;
  
  state.viewerSequence = seq;
  openViewer(seq[0]);
  
  // Toggle timer
  state.slideshowTimer = setInterval(() => {
    const nextIdx = currentViewerIndex() + 1;
    if (nextIdx < state.viewerSequence.length) {
      openViewer(state.viewerSequence[nextIdx], 1);
    } else {
      // Loop or stop
      openViewer(state.viewerSequence[0], 1);
    }
  }, 3000);
  
  // Update play button text inside modal
  const playBtn = document.querySelector("#viewerSlideshowBtn");
  if (playBtn) playBtn.textContent = "⏸ Pause Slideshow";
}

function attachViewerActionsListeners(item) {
  // Share Link
  const shareBtn = document.querySelector("#viewerShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const shareUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + "?media=" + item.id;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Link copied to clipboard!");
      }).catch(() => {
        alert("Failed to copy link: " + shareUrl);
      });
    });
  }

  // More Actions dropdown toggle
  const moreBtn = document.querySelector("#viewerMoreBtn");
  const dropdown = document.querySelector("#viewerActionsDropdown");
  if (moreBtn && dropdown) {
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("hidden");
    });
    // Close dropdown on click outside
    document.addEventListener("click", () => {
      dropdown.classList.add("hidden");
    }, { once: false });
  }

  // Slideshow
  const slideshowBtn = document.querySelector("#viewerSlideshowBtn");
  if (slideshowBtn) {
    slideshowBtn.addEventListener("click", () => {
      if (state.slideshowTimer) {
        clearInterval(state.slideshowTimer);
        state.slideshowTimer = null;
        slideshowBtn.innerHTML = `<i data-lucide="play"></i> <span>Play Slideshow</span>`;
        slideshowBtn.title = "Play Slideshow";
        const bottomBtn = document.querySelector("#viewerSlideshowBtn"); // fallback
        if (bottomBtn) bottomBtn.innerHTML = `<i data-lucide="play"></i> <span>Play Slideshow</span>`;
        if (window.lucide) window.lucide.createIcons();
      } else {
        startSlideshow();
      }
    });
  }
  
  // Favorite
  const favBtn = document.querySelector("#viewerFavoriteBtn");
  if (favBtn) {
    favBtn.addEventListener("click", () => {
      item.favorite = !item.favorite;
      save();
      renderGallery();
      openViewer(item.id);
    });
  }
  
  // Rotate
  const rotateBtn = document.querySelector("#viewerRotateBtn");
  if (rotateBtn) {
    rotateBtn.addEventListener("click", () => {
      state.viewerRotation = (state.viewerRotation + 90) % 360;
      const mediaEl = els.viewerContent.querySelector("img, video");
      if (mediaEl) {
        mediaEl.style.transform = `rotate(${state.viewerRotation}deg)`;
      }
    });
  }
  
  // Hide
  const hideBtn = document.querySelector("#viewerHideBtn");
  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      item.hidden = !item.hidden;
      save();
      renderGallery();
      // If we hid it and it's not visible anymore in current view, close viewer or jump
      const visible = filteredMedia();
      if (!visible.some(v => v.id === item.id)) {
        if (visible.length) {
          navigateViewer(1);
        } else {
          closeViewer();
        }
      } else {
        openViewer(item.id);
      }
    });
  }
  
  // Info pane toggle (central capsule)
  const infoBtn = document.querySelector("#viewerInfoToggleBtn");
  const adjPanel = document.querySelector("#adjustPanel");
  const adjustToggleBtn = document.querySelector("#viewerAdjustToggleBtn");
  if (infoBtn) {
    infoBtn.addEventListener("click", () => {
      const isOpen = els.viewerDialog.classList.toggle("info-open");
      infoBtn.style.color = isOpen ? "var(--accent)" : "";
      
      // Close adjust panel if open
      if (isOpen && adjPanel) {
        adjPanel.classList.add("hidden");
        if (adjustToggleBtn) adjustToggleBtn.style.color = "";
      }
    });
  }

  // Adjust panel toggle (central capsule)
  if (adjustToggleBtn && adjPanel) {
    adjustToggleBtn.addEventListener("click", () => {
      const isHidden = adjPanel.classList.toggle("hidden");
      adjustToggleBtn.style.color = isHidden ? "" : "var(--accent)";
      
      // Close info panel if open
      if (!isHidden) {
        els.viewerDialog.classList.remove("info-open");
        if (infoBtn) infoBtn.style.color = "";
      }
      
      renderFilmstrip();
    });
  }
  
  // Trashing / deleting actions
  const deleteBtn = document.querySelector("#viewerDeleteBtn");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      item.trashed = true;
      save();
      renderSidebarAlbums();
      renderGallery();
      
      const visible = filteredMedia();
      if (visible.length) {
        navigateViewer(1);
      } else {
        els.viewerDialog.close();
      }
    });
  }
  
  const restoreBtn = document.querySelector("#viewerRestoreBtn");
  if (restoreBtn) {
    restoreBtn.addEventListener("click", () => {
      item.trashed = false;
      save();
      renderSidebarAlbums();
      renderGallery();
      openViewer(item.id);
    });
  }
  
  const deletePermBtn = document.querySelector("#viewerDeletePermBtn");
  if (deletePermBtn) {
    deletePermBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to permanently delete this media?")) {
        state.media = state.media.filter(m => m.id !== item.id);
        save();
        renderGallery();
        els.viewerDialog.close();
      }
    });
  }
  
  // Rename handler from Info Panel
  const titleInput = document.querySelector("#infoTitleInput");
  if (titleInput) {
    titleInput.addEventListener("change", () => {
      const newTitle = titleInput.value.trim();
      if (newTitle) {
        item.title = newTitle;
        save();
        renderGallery();
        openViewer(item.id);
      }
    });
  }
  
  // Handle album toggles inside dropdown
  const toggleBtns = document.querySelectorAll(".viewer-toggle-album-btn");
  toggleBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const albumId = btn.dataset.albumId;
      const album = state.albums[albumId];
      if (!album) return;
      
      if (album.mediaIds.includes(item.id)) {
        album.mediaIds = album.mediaIds.filter(id => id !== item.id);
        showToast(`Removed from ${album.name}`);
      } else {
        album.mediaIds.push(item.id);
        showToast(`Added to ${album.name}`);
      }
      
      save();
      renderSidebarAlbums();
      renderGallery();
      openViewer(item.id); // re-renders viewer to update dropdown state
    });
  });

}

function renderFilmstrip() {
  const item = state.media.find((media) => media.id === state.currentMediaId);
  const adjPanel = document.querySelector("#adjustPanel");
  const isAdjustOpen = adjPanel && !adjPanel.classList.contains("hidden");
  
  if (item && item.type === "video" && isAdjustOpen) {
    renderVideoTrimmer(item);
    return;
  }

  els.viewerFilmstrip.innerHTML = state.viewerSequence
    .map((id) => {
      const item = state.media.find((media) => media.id === id);
      if (!item) return "";
      const url = mediaUrl(item);
      const preview = url
        ? item.type === "photo"
          ? `<img src="${url}" alt="" loading="lazy" />`
          : `<video src="${url}" muted preload="metadata"></video>`
        : `<span>${item.type}</span>`;
      return `<button class="${id === state.currentMediaId ? "active" : ""}" data-filmstrip="${id}" type="button" aria-label="Open ${escapeHtml(item.title)}">${preview}</button>`;
    })
    .join("");
}

function renderVideoTrimmer(item) {
  const url = mediaUrl(item);
  const video = els.viewerContent.querySelector("video");
  const duration = video && video.duration ? video.duration : 10;
  
  state.trimStart = state.trimStart !== undefined ? state.trimStart : 0;
  state.trimEnd = state.trimEnd !== undefined ? state.trimEnd : duration;
  
  if (state.trimEnd > duration) state.trimEnd = duration;
  
  function formatTimeShort(secs) {
    if (isNaN(secs)) return "0:00";
    const min = Math.floor(secs / 60);
    const sec = Math.floor(secs % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  }
  
  const startPercent = (state.trimStart / duration) * 100;
  const endPercent = (state.trimEnd / duration) * 100;
  const selectionWidth = endPercent - startPercent;
  
  els.viewerFilmstrip.innerHTML = `
    <div class="video-trimmer-timeline" id="videoTrimmerTimeline">
      <button class="trimmer-play-btn" id="trimmerPlayBtn" type="button">
        <i data-lucide="play" style="width: 14px; height: 14px;"></i>
      </button>
      <span class="trimmer-time" id="trimmerTimeStart">${formatTimeShort(state.trimStart)}</span>
      
      <div class="trimmer-track" id="trimmerTrack">
        <div class="trimmer-frames">
          <video src="${url}" muted preload="metadata" style="object-fit: cover; width: 20%; height: 100%;"></video>
          <video src="${url}" muted preload="metadata" style="object-fit: cover; width: 20%; height: 100%;"></video>
          <video src="${url}" muted preload="metadata" style="object-fit: cover; width: 20%; height: 100%;"></video>
          <video src="${url}" muted preload="metadata" style="object-fit: cover; width: 20%; height: 100%;"></video>
          <video src="${url}" muted preload="metadata" style="object-fit: cover; width: 20%; height: 100%;"></video>
        </div>
        <div class="trimmer-selection" id="trimmerSelection" style="left: ${startPercent}%; width: ${selectionWidth}%;">
          <div class="trimmer-handle left" id="trimmerHandleLeft"></div>
          <div class="trimmer-handle right" id="trimmerHandleRight"></div>
        </div>
      </div>
      
      <span class="trimmer-time" id="trimmerTimeEnd">${formatTimeShort(state.trimEnd)}</span>
      <button class="trimmer-speaker-btn" id="trimmerSpeakerBtn" type="button">
        <i data-lucide="volume-2" style="width: 14px; height: 14px;"></i>
      </button>
      <button class="trimmer-expand-btn" id="trimmerExpandBtn" type="button">
        <i data-lucide="expand" style="width: 14px; height: 14px;"></i>
      </button>
    </div>
  `;
  
  if (window.lucide) window.lucide.createIcons();
  
  const trimmerPlayBtn = document.querySelector("#trimmerPlayBtn");
  if (trimmerPlayBtn && video) {
    trimmerPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      const isPaused = video.paused;
      trimmerPlayBtn.innerHTML = isPaused ? `<i data-lucide="play" style="width:14px;height:14px;"></i>` : `<i data-lucide="pause" style="width:14px;height:14px;"></i>`;
      if (window.lucide) window.lucide.createIcons();
    });
  }
  
  const speakerBtn = document.querySelector("#trimmerSpeakerBtn");
  if (speakerBtn && video) {
    speakerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      speakerBtn.innerHTML = video.muted ? `<i data-lucide="volume-x" style="width:14px;height:14px;"></i>` : `<i data-lucide="volume-2" style="width:14px;height:14px;"></i>`;
      if (window.lucide) window.lucide.createIcons();
    });
  }
  
  const track = document.querySelector("#trimmerTrack");
  const handleLeft = document.querySelector("#trimmerHandleLeft");
  const handleRight = document.querySelector("#trimmerHandleRight");
  const selection = document.querySelector("#trimmerSelection");
  const tStartText = document.querySelector("#trimmerTimeStart");
  const tEndText = document.querySelector("#trimmerTimeEnd");
  
  if (track && handleLeft && handleRight && selection && video) {
    handleLeft.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      
      const onMouseMove = (moveEvent) => {
        const rect = track.getBoundingClientRect();
        let clientX = moveEvent.clientX;
        let pos = (clientX - rect.left) / rect.width;
        if (pos < 0) pos = 0;
        
        const rightPercent = parseFloat(selection.style.left) + parseFloat(selection.style.width);
        const maxPos = (rightPercent / 100) - 0.05;
        if (pos > maxPos) pos = maxPos;
        
        state.trimStart = pos * duration;
        video.currentTime = state.trimStart;
        
        const leftPercent = pos * 100;
        selection.style.left = `${leftPercent}%`;
        selection.style.width = `${rightPercent - leftPercent}%`;
        tStartText.textContent = formatTimeShort(state.trimStart);
      };
      
      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };
      
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });
    
    handleRight.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      
      const onMouseMove = (moveEvent) => {
        const rect = track.getBoundingClientRect();
        let clientX = moveEvent.clientX;
        let pos = (clientX - rect.left) / rect.width;
        if (pos > 1) pos = 1;
        
        const leftPercent = parseFloat(selection.style.left);
        const minPos = (leftPercent / 100) + 0.05;
        if (pos < minPos) pos = minPos;
        
        state.trimEnd = pos * duration;
        video.currentTime = state.trimEnd;
        
        const rightPercent = pos * 100;
        selection.style.width = `${rightPercent - leftPercent}%`;
        tEndText.textContent = formatTimeShort(state.trimEnd);
      };
      
      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };
      
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });

    const registerTouchDrag = (handle, isLeft) => {
      handle.addEventListener("touchstart", (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        const onTouchMove = (moveEvent) => {
          const rect = track.getBoundingClientRect();
          let clientX = moveEvent.touches[0].clientX;
          let pos = (clientX - rect.left) / rect.width;
          if (pos < 0) pos = 0;
          if (pos > 1) pos = 1;
          
          if (isLeft) {
            const rightPercent = parseFloat(selection.style.left) + parseFloat(selection.style.width);
            const maxPos = (rightPercent / 100) - 0.05;
            if (pos > maxPos) pos = maxPos;
            state.trimStart = pos * duration;
            video.currentTime = state.trimStart;
            
            const leftPercent = pos * 100;
            selection.style.left = `${leftPercent}%`;
            selection.style.width = `${rightPercent - leftPercent}%`;
            tStartText.textContent = formatTimeShort(state.trimStart);
          } else {
            const leftPercent = parseFloat(selection.style.left);
            const minPos = (leftPercent / 100) + 0.05;
            if (pos < minPos) pos = minPos;
            state.trimEnd = pos * duration;
            video.currentTime = state.trimEnd;
            
            const rightPercent = pos * 100;
            selection.style.width = `${rightPercent - leftPercent}%`;
            tEndText.textContent = formatTimeShort(state.trimEnd);
          }
        };
        
        const onTouchEnd = () => {
          document.removeEventListener("touchmove", onTouchMove);
          document.removeEventListener("touchend", onTouchEnd);
        };
        
        document.addEventListener("touchmove", onTouchMove, { passive: false });
        document.addEventListener("touchend", onTouchEnd);
      }, { passive: false });
    };
    
    registerTouchDrag(handleLeft, true);
    registerTouchDrag(handleRight, false);
  }
}

function updateViewerNav() {
  const index = currentViewerIndex();
  const hasMany = state.viewerSequence.length > 1;
  els.viewerPrev.hidden = !hasMany;
  els.viewerNext.hidden = !hasMany;
  els.viewerPrev.disabled = index <= 0;
  els.viewerNext.disabled = index >= state.viewerSequence.length - 1;
}

function navigateViewer(step) {
  const index = currentViewerIndex();
  let targetIndex = index + step;
  
  if (targetIndex < 0) targetIndex = 0;
  if (targetIndex >= state.viewerSequence.length) targetIndex = state.viewerSequence.length - 1;
  
  const nextId = state.viewerSequence[targetIndex];
  if (!nextId || nextId === state.currentMediaId) return;
  
  state.viewerRotation = 0; // reset rotation
  openViewer(nextId, step);
}

function renderInfoPanel(item, owner) {
  const metadata = item.metadata || {};
  const rows = [
    ["Uploaded by", owner.name],
    ["Uploaded", formatDate(item.createdAt)],
    ["File name", item.fileName],
    ["File type", item.mimeType],
    ["File size", formatBytes(item.size)],
    ["Dimensions", metadata.dimensions],
    ["Taken", metadata.takenAt],
    ["Camera", metadata.camera],
    ["Location", metadata.location],
    ["Last modified", metadata.lastModified],
  ].filter(([, value]) => value);

  const mapLocation = metadata.location || "California";
  const mapSvg = `
    <div style="margin-top: 10px; border-radius: 10px; overflow: hidden; border: 1px solid var(--sep); height: 95px; position: relative;">
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style="background: #e5e3df;">
        <path d="M0,50 Q25,30 50,70 T100,40" fill="none" stroke="#fff" stroke-width="6"/>
        <path d="M20,0 L20,100 M60,0 L60,100" fill="none" stroke="#fff" stroke-width="2"/>
        <circle cx="50" cy="50" r="4" fill="#007aff" stroke="#fff" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="12" fill="rgba(0,122,255,0.15)"/>
      </svg>
      <div style="position: absolute; bottom: 4px; left: 6px; font-size: 0.65rem; color: #333; font-weight: bold; background: rgba(255,255,255,0.85); padding: 1px 4px; border-radius: 3px;">
        ${escapeHtml(mapLocation)}
      </div>
    </div>
  `;

  return `
    <h3 style="margin: 0 0 12px 0; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: var(--t3); letter-spacing: 0.09em; text-align: left;">Info</h3>
    
    <div class="info-metadata-card" style="background: transparent; border: none; padding: 0; box-shadow: none;">
      <div style="margin-bottom: 12px;">
        <label style="font-size: 0.72rem; text-transform: uppercase; font-weight: 700; color: var(--t3);">Rename Title</label>
        <input type="text" id="infoTitleInput" value="${escapeHtml(item.title)}" style="height: 32px; padding: 0 8px; font-size: 0.85rem; margin-top: 4px; border-radius: 6px; border: 1px solid var(--sep); background: rgba(0,0,0,0.15); color: inherit; width: 100%;" />
      </div>
      <dl class="meta-list" style="font-size: 0.8rem; display: grid; gap: 8px;">
        ${rows.map(([label, value]) => `
          <div style="border-bottom: 1px solid var(--sep); padding-bottom: 4px;">
            <dt style="font-size: 0.65rem; color: var(--t3); font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">${escapeHtml(label)}</dt>
            <dd style="margin: 2px 0 0 0; color: var(--t1); font-weight: 500;">${escapeHtml(value)}</dd>
          </div>
        `).join("")}
      </dl>
      ${mapSvg}
    </div>
  `;
}

function downloadMedia(id) {
  const item = state.media.find((media) => media.id === id);
  const url = item && mediaUrl(item);
  if (!item || !url || !currentRole().download) return;
  const link = document.createElement("a");
  link.href = url;
  link.download = item.fileName || item.title.replace(/\s+/g, "-").toLowerCase();
  link.click();
}

async function handleFiles(files) {
  if (!currentRole().write) {
    alert("Your role can view media, but cannot upload.");
    return;
  }

  const accepted = [...files].filter((file) => file.type.startsWith("image/") || file.type.startsWith("video/"));
  const newItems = [];
  for (const file of accepted) {
    const id = crypto.randomUUID();
    const type = file.type.startsWith("video/") ? "video" : "photo";
    const metadata = await readFileMetadata(file, type);
    await putBlob(id, file);
    const item = {
      id,
      title: file.name.replace(/\.[^/.]+$/, ""),
      fileName: file.name,
      type,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      ownerId: state.currentUserId,
      createdAt: new Date().toISOString(),
      blobKey: id,
      favorite: false,
      hidden: false,
      trashed: false,
      metadata,
    };
    state.media.unshift(item);
    setObjectUrl(item, file);
    newItems.push(item);
    
    // Auto-add to album if uploading while inside a custom album tab
    const currentAlbumId = (state.currentTab && state.currentTab.startsWith("album-")) 
      ? state.currentTab.replace("album-", "") 
      : null;
    if (currentAlbumId && state.albums[currentAlbumId]) {
      state.albums[currentAlbumId].mediaIds.push(id);
    }
  }

  save();
  renderUploads();
  renderGallery();
  
  // Trigger background cloud backup if Google Drive sync is active
  if (state.gdriveConnected) {
    newItems.forEach(item => uploadMediaBackupToGDrive(item));
  }
}

function renderUploads() {
  const mine = state.media.filter((item) => item.ownerId === state.currentUserId);
  els.uploadList.innerHTML = mine.length
    ? mine
        .map(
          (item) => `
            <div class="upload-row">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${item.type} - ${formatBytes(item.size)}</span>
            </div>
          `,
        )
        .join("")
    : `<div class="upload-row"><strong>No uploads yet</strong><span>Choose files to add media.</span></div>`;
}

function renderUsers() {
  els.userList.innerHTML = state.users
    .map(
      (user) => `
        <div class="user-row">
          ${avatarMarkup(user)}
          <strong>${escapeHtml(user.name)}<small>${escapeHtml(user.userId)} - ${escapeHtml(user.password)}</small></strong>
          <div style="display: flex; gap: 8px; align-items: center; justify-self: end; width: 100%;">
            <select data-role-user="${user.id}" ${user.id === state.currentUserId ? "disabled" : ""} style="flex: 1;">
              ${Object.entries(roles)
                .map(([key, role]) => `<option value="${key}" ${user.role === key ? "selected" : ""}>${escapeHtml(role.label)}</option>`)
                .join("")}
            </select>
            ${user.id !== state.currentUserId ? `
              <button class="mac-btn delete-user-btn" data-delete-user="${user.id}" title="Delete User" style="flex: 0 0 auto; width: 28px; height: 28px; border-radius: 6px; border: 1px solid rgba(255, 69, 58, 0.2); background: rgba(255, 69, 58, 0.1); color: var(--red); cursor: pointer; display: grid; place-items: center; transition: background-color 0.2s;">
                <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
              </button>
            ` : `<div style="width: 28px; flex: 0 0 auto;"></div>`}
          </div>
        </div>
      `,
    )
    .join("");
  if (window.lucide) window.lucide.createIcons();
}

async function readFileMetadata(file, type) {
  const base = {
    lastModified: file.lastModified ? formatDate(file.lastModified) : "",
    location: "Home Workspace"
  };

  if (type === "photo") {
    const [dimensions, exif] = await Promise.all([readImageDimensions(file), readJpegExif(file)]);
    return { ...base, ...dimensions, ...exif };
  }

  return base;
}

function readImageDimensions(file) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ dimensions: `${img.naturalWidth} x ${img.naturalHeight}` });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({});
    };
    img.src = url;
  });
}

async function readJpegExif(file) {
  if (!/jpe?g/i.test(file.type)) return {};
  const buffer = await file.slice(0, 256 * 1024).arrayBuffer();
  const view = new DataView(buffer);
  if (view.getUint16(0) !== 0xffd8) return {};

  let offset = 2;
  while (offset + 4 < view.byteLength) {
    if (view.getUint8(offset) !== 0xff) break;
    const marker = view.getUint8(offset + 1);
    const length = view.getUint16(offset + 2);
    if (marker === 0xe1 && readAscii(view, offset + 4, 6) === "Exif\0\0") {
      return parseTiff(view, offset + 10, length - 8);
    }
    offset += 2 + length;
  }
  return {};
}

function parseTiff(view, start, length) {
  const little = readAscii(view, start, 2) === "II";
  const get16 = (offset) => view.getUint16(start + offset, little);
  const get32 = (offset) => view.getUint32(start + offset, little);
  const firstIfd = get32(4);
  const values = {};

  function readIfd(offset) {
    if (!offset || offset > length) return;
    const entries = get16(offset);
    for (let index = 0; index < entries; index += 1) {
      const entry = offset + 2 + index * 12;
      const tag = get16(entry);
      const type = get16(entry + 2);
      const count = get32(entry + 4);
      const valueOffset = get32(entry + 8);
      const inlineOffset = entry + 8;
      const readValue = () => readExifValue(view, start, length, type, count, valueOffset, inlineOffset, little);

      if (tag === 0x010f) values.make = readValue();
      if (tag === 0x0110) values.model = readValue();
      if (tag === 0x0112) values.orientation = String(readValue());
      if (tag === 0x8769) readIfd(valueOffset);
      if (tag === 0x9003) values.takenAt = formatExifDate(readValue());
    }
  }

  readIfd(firstIfd);
  return {
    camera: [values.make, values.model].filter(Boolean).join(" "),
    orientation: values.orientation,
    takenAt: values.takenAt,
  };
}

function readExifValue(view, start, length, type, count, valueOffset, inlineOffset, little) {
  const typeSizes = { 2: 1, 3: 2, 4: 4 };
  const total = (typeSizes[type] || 1) * count;
  const absolute = total <= 4 ? start + inlineOffset : start + valueOffset;
  if (absolute < start || absolute + total > start + length) return "";
  if (type === 2) return readAscii(view, absolute, count).replace(/\0/g, "").trim();
  if (type === 3) return view.getUint16(absolute, little);
  if (type === 4) return view.getUint32(absolute, little);
  return "";
}

function readAscii(view, offset, length) {
  let output = "";
  for (let index = 0; index < length && offset + index < view.byteLength; index += 1) {
    output += String.fromCharCode(view.getUint8(offset + index));
  }
  return output;
}

function formatExifDate(value) {
  if (!value) return "";
  return value.replace(/^(\d{4}):(\d{2}):(\d{2})/, "$1-$2-$3");
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("fun-movements-db", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("media");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function putBlob(key, blob) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("media", "readwrite");
    tx.objectStore("media").put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getBlob(key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("media", "readonly");
    const request = tx.objectStore("media").get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function setObjectUrl(item, blob) {
  const existing = state.urls.get(item.id);
  if (existing) URL.revokeObjectURL(existing);
  state.urls.set(item.id, URL.createObjectURL(blob));
}

// ═══ GOOGLE DRIVE API INTEGRATION ═══

// Check GDrive connection status with server
async function checkGDriveStatus() {
  try {
    const res = await fetch("/api/gdrive/status");
    const data = await res.json();
    state.gdriveConnected = data.connected;
    if (data.folderId) {
      state.gdriveFolderId = data.folderId;
    }
  } catch (err) {
    console.error("Failed to check Google Drive status:", err);
    state.gdriveConnected = false;
  }
}

// Global window message listener for OAuth popup completion
window.addEventListener("message", async (e) => {
  if (e.data === "gdrive-connected") {
    showToast("Connected to Google Drive successfully!");
    await checkGDriveStatus();
    renderSettingsView();
    await syncGDriveMetadata();
  }
});

// Synchronize metadata via server proxy
async function syncGDriveMetadata() {
  if (!state.gdriveConnected) return;
  
  try {
    const content = {
      media: state.media,
      albums: state.albums
    };
    
    const res = await fetch("/api/gdrive/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content)
    });
    
    if (res.status === 401) {
      state.gdriveConnected = false;
      renderSettingsView();
      showToast("Google session expired on server. Please reconnect.");
      return;
    }
    
    if (!res.ok) throw new Error("Sync failed on server");
    
    const serverData = await res.json();
    
    // Merge returned data back to client state
    let updated = false;
    if (serverData.media && Array.isArray(serverData.media)) {
      serverData.media.forEach(serverItem => {
        const localIdx = state.media.findIndex(m => m.id === serverItem.id);
        if (localIdx === -1) {
          state.media.push(serverItem);
          updated = true;
        } else {
          const localItem = state.media[localIdx];
          if (!localItem.gdriveFileId && serverItem.gdriveFileId) {
            localItem.gdriveFileId = serverItem.gdriveFileId;
            localItem.blobKey = serverItem.gdriveFileId;
            updated = true;
          }
        }
      });
    }
    
    if (serverData.albums && typeof serverData.albums === "object") {
      Object.entries(serverData.albums).forEach(([albumId, serverAlbum]) => {
        if (!state.albums[albumId]) {
          state.albums[albumId] = serverAlbum;
          updated = true;
        } else {
          const localAlbum = state.albums[albumId];
          serverAlbum.mediaIds.forEach(id => {
            if (!localAlbum.mediaIds.includes(id)) {
              localAlbum.mediaIds.push(id);
              updated = true;
            }
          });
        }
      });
    }
    
    if (updated) {
      save();
      renderSidebarAlbums();
      renderGallery();
    }
    
    // Trigger background hydration in case we got new media metadata from cloud
    hydrateMedia();
    
  } catch (err) {
    console.error("Error syncing metadata:", err);
  }
}

// Upload file proxy helper
async function uploadFileToGDrive(name, mimeType, blob) {
  try {
    const res = await fetch("/api/gdrive/upload", {
      method: "POST",
      headers: {
        "X-File-Name": encodeURIComponent(name),
        "X-Mime-Type": mimeType
      },
      body: blob
    });
    
    if (!res.ok) throw new Error("File upload failed on server");
    const result = await res.json();
    return result;
  } catch (err) {
    console.error("Upload proxy error:", err);
    return null;
  }
}

// Download file proxy helper
async function downloadFileFromGDrive(fileId) {
  const res = await fetch(`/api/gdrive/download?fileId=${fileId}`);
  if (!res.ok) throw new Error("File download failed on server");
  return await res.blob();
}

// Automatic background backup
async function uploadMediaBackupToGDrive(item) {
  if (!state.gdriveConnected || item.gdriveFileId) return;
  
  try {
    const blob = await getBlob(item.blobKey);
    if (!blob) return;
    
    showToast(`Backing up ${item.title} to Google Drive...`);
    const file = await uploadFileToGDrive(item.fileName, item.mimeType, blob);
    
    if (file && file.id) {
      item.gdriveFileId = file.id;
      item.blobKey = file.id; // use Google Drive ID as reference
      save();
      
      // Update metadata on server
      await syncGDriveMetadata();
      showToast(`Backup complete: ${item.title}`);
    }
  } catch (err) {
    console.error("Failed to backup media:", err);
  }
}

// Query GDrive status on window load
window.addEventListener("load", () => {
  setTimeout(async () => {
    await checkGDriveStatus();
    if (state.gdriveConnected) {
      syncGDriveMetadata();
    }
  }, 1000);
});

async function hydrateMedia() {
  await Promise.all(
    state.media.map(async (item) => {
      if (!item.blobKey || state.urls.has(item.id)) return;
      
      try {
        let blob = await getBlob(item.blobKey);
        
        // If not found locally, download from Google Drive proxy
        if (!blob && item.gdriveFileId && state.gdriveConnected) {
          blob = await downloadFileFromGDrive(item.gdriveFileId);
          if (blob) {
            // Cache locally in IndexedDB
            await putBlob(item.gdriveFileId, blob);
          }
        }
        
        if (blob) {
          setObjectUrl(item, blob);
        }
      } catch (err) {
        console.error(`Failed to hydrate media ${item.title}:`, err);
      }
    }),
  );
  renderGallery();
}

// Startup Listeners
els.startButton.addEventListener("click", showLogin);
els.demoButton.addEventListener("click", showLogin);

els.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const userId = els.loginUserId.value.trim().toLowerCase();
  const password = els.loginPassword.value;
  const user = state.users.find((candidate) => candidate.userId.toLowerCase() === userId && candidate.password === password);
  if (!user) {
    alert("Invalid user ID or password.");
    return;
  }
  state.currentUserId = user.id;
  els.loginPanel.classList.add("auth-success");
  window.setTimeout(() => {
    els.loginPanel.classList.add("hidden");
    els.welcomeToast.innerHTML = `Welcome back<strong>${escapeHtml(user.name)}</strong>`;
    els.welcomeToast.classList.remove("hidden");
  }, 240);
  window.setTimeout(showWorkspace, 1320);
});

// macOS Navigation Sidebar tabs click
document.querySelectorAll(".sidebar [data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    navigateToTab(button.dataset.tab);
  });
});

// Sidebar utilities view button
document.querySelectorAll(".sidebar [data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    navigateToTab(btn.dataset.view);
  });
});

// Sidebar collapse toggle
if (els.sidebarToggleBtn) {
  els.sidebarToggleBtn.addEventListener("click", () => {
    els.workspace.classList.toggle("sidebar-collapsed");
  });
}

// History arrows
if (els.historyBackBtn) {
  els.historyBackBtn.addEventListener("click", goHistoryBack);
}
if (els.historyForwardBtn) {
  els.historyForwardBtn.addEventListener("click", goHistoryForward);
}

// Aspect ratio grid toggle
if (els.aspectRatioBtn) {
  els.aspectRatioBtn.addEventListener("click", () => {
    if (state.aspectRatioMode === "square") {
      state.aspectRatioMode = "original";
      els.aspectRatioBtn.textContent = "Aspect";
    } else {
      state.aspectRatioMode = "square";
      els.aspectRatioBtn.textContent = "Square";
    }
    renderGallery();
  });
}



// Theme switch listener
if (els.themeToggleBtn) {
  els.themeToggleBtn.addEventListener("click", toggleTheme);
}

// Permissions dropdown listener
if (els.permissionsBtn && els.permissionsDropdown) {
  els.permissionsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.permissionsDropdown.classList.toggle("hidden");
  });
  document.addEventListener("click", (e) => {
    if (!els.permissionsDropdown.classList.contains("hidden") && !e.target.closest(".permissions-dropdown-container")) {
      els.permissionsDropdown.classList.add("hidden");
    }
  });
}

// Sidebar Sharing mock listeners
const sidebarSharedBtn = document.querySelector("#sidebarSharedBtn");
if (sidebarSharedBtn) {
  sidebarSharedBtn.addEventListener("click", () => {
    showToast("Shared links created in Lightbox appear publicly.");
  });
}
const sidebarActivityBtn = document.querySelector("#sidebarActivityBtn");
if (sidebarActivityBtn) {
  sidebarActivityBtn.addEventListener("click", () => {
    showToast("Audit logs: active user access verified.");
  });
}

// Segmented view mode
document.querySelectorAll("#librarySegmentedControl button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#librarySegmentedControl button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const mode = button.dataset.library;
    state.libraryMode = mode;
    
    // Sync mobile segmented control buttons
    document.querySelectorAll(".capsule-state-b button").forEach(b => {
      b.classList.toggle("active", b.dataset.librarySeg === mode);
    });
    
    renderGallery();
  });
});

// Custom Albums Popup and forms listeners
if (els.addAlbumBtn) {
  els.addAlbumBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.createAlbumDialog.showModal();
  });
}

if (els.cancelCreateAlbumBtn) {
  els.cancelCreateAlbumBtn.addEventListener("click", () => {
    els.createAlbumDialog.close();
  });
}

if (els.createAlbumForm) {
  els.createAlbumForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.newAlbumNameInput.value.trim();
    if (!name) return;
    
    const id = crypto.randomUUID();
    state.albums[id] = {
      name: name,
      mediaIds: []
    };
    save();
    renderSidebarAlbums();
    els.createAlbumDialog.close();
    els.createAlbumForm.reset();
    navigateToTab(`album-${id}`);
  });
}

// Toast helper
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "share-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  
  window.requestAnimationFrame(() => {
    toast.classList.add("visible");
  });
  
  window.setTimeout(() => {
    toast.classList.remove("visible");
    window.setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Shrink close animation
function closeViewer() {
  closeViewerWithPhysics(0);
}

// Viewer specific close triggers
if (els.viewerCloseBtn) {
  els.viewerCloseBtn.addEventListener("click", () => {
    closeViewer();
  });
}

els.viewerDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeViewer();
});

els.viewerDialog.addEventListener("close", () => {
  if (state.slideshowTimer) {
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
  }
  state.viewerRotation = 0;
  
  // Pause any video inside viewer on close
  const video = els.viewerContent.querySelector("video");
  if (video) {
    video.pause();
  }
});

els.searchInput.addEventListener("input", renderGallery);

// Delegate other actions
els.mediaGrid.addEventListener("click", (event) => {
  const downloadId = event.target.closest("[data-download]")?.dataset.download;
  if (downloadId) downloadMedia(downloadId);
});

els.viewerDialog.addEventListener("click", (event) => {
  const downloadId = event.target.closest("[data-download]")?.dataset.download;
  if (downloadId) downloadMedia(downloadId);
});

els.viewerPrev.addEventListener("click", () => navigateViewer(-1));
els.viewerNext.addEventListener("click", () => navigateViewer(1));
els.viewerFilmstrip.addEventListener("click", (event) => {
  const id = event.target.closest("[data-filmstrip]")?.dataset.filmstrip;
  if (!id || id === state.currentMediaId) return;
  const currentIndex = currentViewerIndex();
  const nextIndex = state.viewerSequence.indexOf(id);
  openViewer(id, nextIndex > currentIndex ? 1 : -1);
});

els.viewerDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") navigateViewer(-1);
  if (event.key === "ArrowRight") navigateViewer(1);
  if (event.key === "Escape") {
    event.preventDefault();
    closeViewer();
  }
  if (event.key.toLowerCase() === "i") {
    const infoButton = document.querySelector("#viewerInfoToggleBtn");
    infoButton?.click();
  }
  if (event.key.toLowerCase() === "f") {
    const favBtn = document.querySelector("#viewerFavoriteBtn");
    favBtn?.click();
  }
});

let isSwipingDismiss = false;
let isSwipingHorizontal = false;
let viewerMediaEl = null;

els.viewerContent.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.pointerType !== "touch") return;
  
  // Ignore gestures if event target is inside video controls bar or mobile overlay play button
  if (event.target.closest(".video-controls-bar") || event.target.closest(".video-mobile-play-overlay")) {
    return;
  }
  
  if (viewerSpring) {
    viewerSpring.stop();
  }
  
  state.swipeStartX = event.clientX;
  state.swipeStartY = event.clientY;
  state.lastMoveTime = performance.now();
  state.lastMoveX = event.clientX;
  state.lastMoveY = event.clientY;
  state.pointerVelocityX = 0;
  state.pointerVelocityY = 0;
  isSwipingDismiss = false;
  isSwipingHorizontal = false;
  viewerMediaEl = els.viewerContent.querySelector("img, video, .custom-video-player");
  
  if (viewerMediaEl) {
    viewerMediaEl.style.transition = "none";
  }
});

els.viewerContent.addEventListener("pointermove", (event) => {
  if (!state.swipeStartY || !viewerMediaEl) return;
  
  const now = performance.now();
  const dt = (now - state.lastMoveTime) / 1000;
  
  const dy = event.clientY - state.swipeStartY;
  const dx = event.clientX - state.swipeStartX;
  
  if (dt > 0) {
    state.pointerVelocityY = (event.clientY - state.lastMoveY) / dt;
    state.pointerVelocityX = (event.clientX - state.lastMoveX) / dt;
  }
  state.lastMoveTime = now;
  state.lastMoveX = event.clientX;
  state.lastMoveY = event.clientY;
  
  if (!isSwipingDismiss && !isSwipingHorizontal) {
    if (dy > 15 && Math.abs(dy) > Math.abs(dx) * 1.2 && !state.slideshowTimer) {
      isSwipingDismiss = true;
    } else if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      isSwipingHorizontal = true;
    }
  }
  
  if (isSwipingDismiss) {
    const scale = Math.max(0.65, 1 - (dy / 800));
    viewerMediaEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
    
    const bgOpacity = Math.max(0.2, 0.95 - (dy / 400));
    els.viewerDialog.style.backgroundColor = `rgba(${getViewerBgRgb()}, ${bgOpacity})`;
    els.viewerDialog.style.backdropFilter = `blur(${Math.max(0, 40 - (dy / 10))}px)`;
    
    setViewerChromeOpacity(Math.max(0, 1 - (dy / 100)));
  } else if (isSwipingHorizontal) {
    viewerMediaEl.style.transform = `translate3d(${dx}px, 0, 0)`;
  }
});

els.viewerContent.addEventListener("pointerup", (event) => {
  if (!state.swipeStartY) return;
  
  const dx = event.clientX - state.swipeStartX;
  const dy = event.clientY - state.swipeStartY;
  
  const velocityY = state.pointerVelocityY || 0;
  const velocityX = state.pointerVelocityX || 0;
  
  state.swipeStartX = 0;
  state.swipeStartY = 0;
  
  if (isSwipingDismiss && viewerMediaEl) {
    isSwipingDismiss = false;
    
    if (dy > 140 || (dy > 40 && velocityY > 500)) {
      closeViewerWithPhysics(velocityY);
    } else {
      const scaleMatch = viewerMediaEl.style.transform.match(/scale\(([^)]+)\)/);
      const currentScale = scaleMatch ? parseFloat(scaleMatch[1]) : 1;
      snapViewerBack(dx, dy, currentScale, velocityX, velocityY);
      setViewerChromeOpacity(1);
    }
    return;
  }
  
  if (isSwipingHorizontal && viewerMediaEl) {
    isSwipingHorizontal = false;
    if (Math.abs(dx) > 100 || (Math.abs(dx) > 30 && Math.abs(velocityX) > 300)) {
      navigateViewer(dx < 0 ? 1 : -1);
    } else {
      viewerMediaEl.style.transition = "transform 0.3s ease";
      viewerMediaEl.style.transform = "translate3d(0, 0, 0)";
    }
    return;
  }
  
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    navigateViewer(dx < 0 ? 1 : -1);
  }
});

els.pickFilesButton.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", (event) => handleFiles(event.target.files));

// Delegated handler to trigger file upload for custom albums
document.addEventListener("click", (e) => {
  if (e.target.closest("#albumUploadBtn") || e.target.closest("#albumEmptyUploadBtn")) {
    els.fileInput.click();
  }
});

["dragenter", "dragover"].forEach((eventName) => {
  els.uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.uploadZone.classList.add("active");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  els.uploadZone.addEventListener(eventName, () => els.uploadZone.classList.remove("active"));
});

els.uploadZone.addEventListener("drop", (event) => {
  event.preventDefault();
  handleFiles(event.dataTransfer.files);
});

els.addUserForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentRole().admin) return;
  const name = els.newUserName.value.trim();
  const userId = slugify(els.newUserId.value);
  const password = els.newUserPassword.value.trim();
  if (!name || !userId || !password) return;
  if (state.users.some((user) => user.userId.toLowerCase() === userId.toLowerCase())) {
    alert("That user ID already exists.");
    return;
  }
  state.users.push({
    id: crypto.randomUUID(),
    name,
    userId,
    password,
    role: els.newUserRole.value,
    createdAt: new Date().toISOString(),
  });
  els.addUserForm.reset();
  save();
  renderUsers();
});

els.userList.addEventListener("change", (event) => {
  if (!currentRole().admin) return;
  const userId = event.target.dataset.roleUser;
  if (!userId) return;
  const user = state.users.find((item) => item.id === userId);
  user.role = event.target.value;
  save();
  renderShell();
  renderUsers();
});

els.userList.addEventListener("click", (event) => {
  if (!currentRole().admin) return;
  const deleteBtn = event.target.closest("[data-delete-user]");
  if (!deleteBtn) return;
  
  const userId = deleteBtn.dataset.deleteUser;
  if (!userId) return;
  
  const user = state.users.find((u) => u.id === userId);
  if (!user) return;
  
  if (confirm(`Are you sure you want to delete user "${user.name}"?`)) {
    state.users = state.users.filter((u) => u.id !== userId);
    save();
    renderUsers();
  }
});

function performLogout() {
  state.currentUserId = null;
  els.workspace.classList.add("hidden");
  els.loginPanel.classList.remove("hidden", "auth-success");
  els.welcomeToast.classList.add("hidden");
  els.loginScreen.classList.remove("hidden");
  if (els.loginPassword) els.loginPassword.value = "";
  if (els.loginUserId) els.loginUserId.focus();
}

if (els.logoutButton) {
  els.logoutButton.addEventListener("click", performLogout);
}

function renderCollectionsView() {
  const container = document.querySelector("#collectionsPillsGrid");
  if (!container) return;
  
  const hasWrite = currentRole().write;
  const isAdmin = currentRole().admin;
  
  // Calculate counts
  const favCount = state.media.filter(item => item.favorite && !item.hidden && !item.trashed).length;
  const recentsCount = state.media.filter(item => !item.hidden && !item.trashed).length;
  const trashCount = state.media.filter(item => item.trashed).length;
  const hiddenCount = state.media.filter(item => item.hidden && !item.trashed).length;
  const imagesCount = state.media.filter(item => item.type === "photo" && !item.hidden && !item.trashed).length;
  const videosCount = state.media.filter(item => item.type === "video" && !item.hidden && !item.trashed).length;
  
  const pills = [
    { id: "recents", label: "Recents", icon: "clock", count: recentsCount },
    { id: "favorites", label: "Favorites", icon: "heart", count: favCount, color: "#ff3b30" },
    { id: "memories", label: "Memories", icon: "sparkles" },
    { id: "albums-tab", label: "Albums", icon: "folder" },
    { id: "places-map", label: "Places", icon: "map" },
    { id: "images-only", label: "Images Only", icon: "image", count: imagesCount },
    { id: "videos-only", label: "Videos Only", icon: "video", count: videosCount },
  ];
  
  if (hasWrite) {
    pills.push({ id: "hidden-media", label: "Hidden", icon: "eye-off", count: hiddenCount });
  }
  pills.push({ id: "trash", label: "Recently Deleted", icon: "trash-2", count: trashCount });
  
  if (hasWrite) {
    pills.push({ id: "upload", label: "Upload Media", icon: "upload" });
  }
  if (isAdmin) {
    pills.push({ id: "admin", label: "Admin Settings", icon: "shield" });
  }
  pills.push({ id: "settings", label: "Settings", icon: "settings" });
  
  container.innerHTML = pills.map(p => {
    const countBadge = p.count !== undefined ? `<span class="pill-count-badge">${p.count}</span>` : "";
    const colorStyle = p.color ? `style="color: ${p.color};"` : "";
    return `
      <button class="collection-pill" data-tab-link="${p.id}" type="button">
        <div class="collection-pill-left">
          <i data-lucide="${p.icon}" ${colorStyle}></i>
          <span class="collection-pill-label">${escapeHtml(p.label)}</span>
        </div>
        <div class="collection-pill-right">
          ${countBadge}
          <i data-lucide="chevron-right" class="chevron-arrow"></i>
        </div>
      </button>
    `;
  }).join("");
  
  if (window.lucide) window.lucide.createIcons();
  
  // Bind click listeners to pills
  container.querySelectorAll(".collection-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      navigateToTab(pill.dataset.tabLink);
    });
  });
}

function renderSettingsView() {
  const container = document.querySelector(".settings-container");
  if (!container) return;
  
  const user = currentUser();
  if (!user) return;
  
  const role = currentRole();
  const avatar = avatarFor(user);
  
  let menuRowsHtml = "";
  
  // 1. Upload row (only shown if write permissions exist)
  if (role.write) {
    menuRowsHtml += `
      <button class="settings-row" type="button" data-action="go-upload">
        <span class="settings-row-left">
          <i data-lucide="upload" class="settings-row-icon"></i>
          <span>Upload Media</span>
        </span>
        <i data-lucide="chevron-right" style="width: 14px; height: 14px; opacity: 0.4;"></i>
      </button>
    `;
  }
  
  // 2. Admin Settings row (only shown if user is admin)
  if (role.admin) {
    menuRowsHtml += `
      <button class="settings-row" type="button" data-action="go-admin">
        <span class="settings-row-left">
          <i data-lucide="settings" class="settings-row-icon"></i>
          <span>Admin Settings</span>
        </span>
        <i data-lucide="chevron-right" style="width: 14px; height: 14px; opacity: 0.4;"></i>
      </button>
    `;
  }
  
  // 3. Logout row (always shown)
  menuRowsHtml += `
    <button class="settings-row danger" type="button" id="mobileLogoutBtn">
      <span class="settings-row-left">
        <i data-lucide="log-out" class="settings-row-icon"></i>
        <span>Log Out</span>
      </span>
    </button>
  `;
  
  let gdriveSyncHtml = "";
  if (role.write) {
    const isConnected = state.gdriveConnected;
    const statusClass = isConnected ? "connected" : "disconnected";
    const statusText = isConnected ? "Connected (Shared Database)" : "Disconnected";
    const statusIcon = isConnected ? "check-circle" : "x-circle";
    
    let configArea = "";
    if (role.admin) {
      if (!isConnected) {
        configArea = `
          <div class="gdrive-body" style="margin-bottom: 8px;">
            Configure Google Drive to act as the global shared database for photos/videos. All users will sync to this account.
          </div>
          <div class="gdrive-field" style="margin-bottom: 8px;">
            <label for="gdriveClientIdInput">Google Client ID</label>
            <input type="text" class="gdrive-input" id="gdriveClientIdInput" placeholder="Paste Client ID here..." />
          </div>
          <div class="gdrive-field" style="margin-bottom: 8px;">
            <label for="gdriveClientSecretInput">Google Client Secret</label>
            <input type="password" class="gdrive-input" id="gdriveClientSecretInput" placeholder="Paste Client Secret here..." />
          </div>
          <div class="gdrive-actions">
            <button class="gdrive-btn" id="gdriveConnectBtn" type="button">Connect Google Drive</button>
          </div>
          <div class="gdrive-guide" style="margin-top: 10px;">
            <strong>Setup Guide:</strong><br/>
            1. Go to <a href="https://console.cloud.google.com/" target="_blank">Google Cloud Console</a>.<br/>
            2. Configure the OAuth consent screen with <strong>External</strong> status, and add your test emails under <strong>Test users</strong>.<br/>
            3. Search for and enable the <strong>Google Drive API</strong> in the API Library.<br/>
            4. Create an <strong>OAuth client ID</strong> for a <strong>Web application</strong>.<br/>
            5. Add <code>http://localhost:8000/api/gdrive/callback</code> to <strong>Authorized redirect URIs</strong>.<br/>
            6. Paste the Client ID and Secret above.
          </div>
        `;
      } else {
        configArea = `
          <div class="gdrive-body">
            The shared gallery database is connected to Google Drive. Uploads from all devices will sync to this repository.
          </div>
          <div class="gdrive-status ${statusClass}" style="margin: 8px 0;">
            <i data-lucide="${statusIcon}" style="width:13px;height:13px;"></i>
            <span>${statusText}</span>
          </div>
          <div class="gdrive-actions">
            <button class="gdrive-btn" id="gdriveSyncNowBtn" type="button"><i data-lucide="refresh-cw" style="width:13px;height:13px;"></i> Sync Now</button>
            <button class="gdrive-btn danger" id="gdriveDisconnectBtn" type="button">Disconnect</button>
          </div>
        `;
      }
    } else {
      configArea = `
        <div class="gdrive-body">
          ${isConnected ? "Shared cloud database is active. Your uploads will automatically back up to the gallery cloud." : "Shared cloud database is currently disconnected. Contact the administrator to set up backup."}
        </div>
        <div class="gdrive-status ${statusClass}" style="margin: 8px 0 0 0;">
          <i data-lucide="${statusIcon}" style="width:13px;height:13px;"></i>
          <span>${statusText}</span>
        </div>
      `;
    }
    
    gdriveSyncHtml = `
      <div class="gdrive-card">
        <div class="gdrive-header">
          <i data-lucide="cloud"></i>
          <span>Shared Cloud Storage</span>
        </div>
        ${configArea}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="settings-profile-card">
      <div class="settings-profile-avatar" style="background: ${avatar.color}; color: #000;">
        ${escapeHtml(avatar.initials)}
      </div>
      <div class="settings-profile-details">
        <div class="settings-profile-name">${escapeHtml(user.name)}</div>
        <div class="settings-profile-uid">User ID: ${escapeHtml(user.id)}</div>
        <div class="settings-profile-role-badge">${escapeHtml(role.label)}</div>
      </div>
    </div>
    
    <div class="settings-group" style="margin-top: 10px;">
      ${menuRowsHtml}
    </div>
    
    ${gdriveSyncHtml}
  `;
  
  // Bind click listener for upload and admin navigation
  const goUploadBtn = container.querySelector("[data-action='go-upload']");
  if (goUploadBtn) {
    goUploadBtn.addEventListener("click", () => navigateToTab("upload"));
  }
  
  const goAdminBtn = container.querySelector("[data-action='go-admin']");
  if (goAdminBtn) {
    goAdminBtn.addEventListener("click", () => navigateToTab("admin"));
  }
  
  // Bind click listener for logout
  const mobileLogoutBtn = document.querySelector("#mobileLogoutBtn");
  if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener("click", performLogout);
  }

  // Bind Google Drive Config actions
  const connectBtn = document.querySelector("#gdriveConnectBtn");
  if (connectBtn) {
    connectBtn.addEventListener("click", async () => {
      const clientId = document.querySelector("#gdriveClientIdInput").value.trim();
      const clientSecret = document.querySelector("#gdriveClientSecretInput").value.trim();
      if (!clientId || !clientSecret) {
        alert("Please enter both the Client ID and Client Secret.");
        return;
      }
      
      showToast("Saving credentials on server...");
      try {
        const res = await fetch("/api/gdrive/setup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clientId, clientSecret })
        });
        if (!res.ok) throw new Error("Failed to save configuration");
        
        // Open OAuth authorization flow in a popup
        window.open('/api/gdrive/connect', 'gdrive_auth', 'width=600,height=630');
      } catch (err) {
        alert("Error configuring credentials: " + err.message);
      }
    });
  }

  const disconnectBtn = document.querySelector("#gdriveDisconnectBtn");
  if (disconnectBtn) {
    disconnectBtn.addEventListener("click", async () => {
      if (confirm("Disconnect Google Drive cloud sync and delete configuration from server?")) {
        try {
          const res = await fetch("/api/gdrive/disconnect", { method: "POST" });
          if (res.ok) {
            state.gdriveConnected = false;
            state.gdriveFolderId = null;
            state.gdriveMetadataFileId = null;
            renderSettingsView();
            showToast("Disconnected from Google Drive");
          }
        } catch (err) {
          showToast("Disconnect failed: " + err.message);
        }
      }
    });
  }

  const syncNowBtn = document.querySelector("#gdriveSyncNowBtn");
  if (syncNowBtn) {
    syncNowBtn.addEventListener("click", async () => {
      showToast("Syncing with Google Drive...");
      try {
        await syncGDriveMetadata();
        showToast("Sync complete!");
      } catch (err) {
        showToast("Sync failed: " + err.message);
      }
    });
  }
  
  if (window.lucide) window.lucide.createIcons();
}

function renderIosAlbumsView() {
  const mediaList = state.media;
  
  // Calculate folder counts
  const recentsCount = mediaList.filter(item => !item.hidden && !item.trashed).length;
  const favoritesCount = mediaList.filter(item => item.favorite && !item.hidden && !item.trashed).length;
  const hiddenCount = mediaList.filter(item => item.hidden && !item.trashed).length;
  const trashCount = mediaList.filter(item => item.trashed).length;
  
  const recentsList = mediaList.filter(item => !item.hidden && !item.trashed);
  const recentsPreview = recentsList.length ? mediaUrl(recentsList[0]) : "";
  
  const favList = mediaList.filter(item => item.favorite && !item.hidden && !item.trashed);
  const favPreview = favList.length ? mediaUrl(favList[0]) : "";
  
  let html = `
    <div class="ios-albums-section">
      <h3 class="ios-albums-title">My Albums</h3>
      <div class="ios-albums-grid">
        <!-- Recents -->
        <div class="ios-album-card" data-album-tab="recents">
          <div class="ios-album-preview-stack">
            ${recentsPreview ? `<img class="ios-album-preview-img" src="${recentsPreview}" alt="Recents" />` : `<div class="ios-album-empty-preview"><i data-lucide="clock" style="width: 32px; height: 32px; stroke-width: 1.5px; color: var(--muted);"></i></div>`}
          </div>
          <h4 class="ios-album-title">Recents</h4>
          <span class="ios-album-count">${recentsCount}</span>
        </div>
        
        <!-- Favorites -->
        <div class="ios-album-card" data-album-tab="favorites">
          <div class="ios-album-preview-stack">
            ${favPreview ? `<img class="ios-album-preview-img" src="${favPreview}" alt="Favorites" />` : `<div class="ios-album-empty-preview"><i data-lucide="heart" style="width: 32px; height: 32px; stroke-width: 1.5px; color: var(--muted);"></i></div>`}
          </div>
          <h4 class="ios-album-title">Favorites</h4>
          <span class="ios-album-count">${favoritesCount}</span>
        </div>
  `;
  
  const customAlbums = Object.entries(state.albums);
  customAlbums.forEach(([id, album]) => {
    const albumItems = mediaList.filter(item => album.mediaIds.includes(item.id) && !item.hidden && !item.trashed);
    const preview = albumItems.length ? mediaUrl(albumItems[0]) : "";
    html += `
      <div class="ios-album-card" data-album-tab="album-${id}">
        <div class="ios-album-preview-stack">
          ${preview ? `<img class="ios-album-preview-img" src="${preview}" alt="${escapeHtml(album.name)}" />` : `<div class="ios-album-empty-preview"><i data-lucide="folder" style="width: 32px; height: 32px; stroke-width: 1.5px; color: var(--muted);"></i></div>`}
        </div>
        <h4 class="ios-album-title">${escapeHtml(album.name)}</h4>
        <span class="ios-album-count">${albumItems.length}</span>
      </div>
    `;
  });
  
  // New Album Button Card (Visible to write role)
  if (currentRole().write) {
    html += `
      <div class="ios-album-card create-new-album-card" id="mobileCreateAlbumCard" style="cursor: pointer;">
        <div class="ios-album-preview-stack">
          <div class="ios-album-empty-preview" style="border: 2px dashed var(--sep-2); display: flex; align-items: center; justify-content: center; height: 100%; border-radius: 12px; background: rgba(0,0,0,0.02);">
            <i data-lucide="plus" style="width: 32px; height: 32px; stroke-width: 2.2px; color: var(--accent);"></i>
          </div>
        </div>
        <h4 class="ios-album-title" style="color: var(--accent);">New Album</h4>
        <span class="ios-album-count" style="color: var(--accent);">Create</span>
      </div>
    `;
  }
  
  html += `
      </div>
    </div>
  `;
  
  const videosCount = mediaList.filter(item => item.type === "video" && !item.hidden && !item.trashed).length;
  const photosCount = mediaList.filter(item => item.type === "photo" && !item.hidden && !item.trashed).length;
  
  html += `
    <div class="ios-list-group">
      <h3 class="ios-albums-title">Media Types</h3>
      <div class="ios-list-item" data-album-tab="images-only">
        <div class="ios-list-item-left">
          <i data-lucide="image" class="ios-list-icon" style="color: #007aff;"></i>
          <span>Images</span>
        </div>
        <div class="ios-list-item-right">
          <span>${photosCount}</span>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--muted);"></i>
        </div>
      </div>
      <div class="ios-list-item" data-album-tab="videos-only">
        <div class="ios-list-item-left">
          <i data-lucide="video" class="ios-list-icon" style="color: #34c759;"></i>
          <span>Videos</span>
        </div>
        <div class="ios-list-item-right">
          <span>${videosCount}</span>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--muted);"></i>
        </div>
      </div>
    </div>
  `;
  
  html += `
    <div class="ios-list-group" style="margin-bottom: 40px;">
      <h3 class="ios-albums-title">Utilities</h3>
      <div class="ios-list-item" data-album-tab="hidden-media">
        <div class="ios-list-item-left">
          <i data-lucide="eye-off" class="ios-list-icon" style="color: #8e8e93;"></i>
          <span>Hidden</span>
        </div>
        <div class="ios-list-item-right">
          <i data-lucide="lock" style="width: 12px; height: 12px; color: var(--muted); margin-right: 4px;"></i>
          <span>${hiddenCount}</span>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--muted);"></i>
        </div>
      </div>
      <div class="ios-list-item" data-album-tab="trash">
        <div class="ios-list-item-left">
          <i data-lucide="trash-2" class="ios-list-icon" style="color: #ff3b30;"></i>
          <span>Recently Deleted</span>
        </div>
        <div class="ios-list-item-right">
          <span>${trashCount}</span>
          <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: var(--muted);"></i>
        </div>
      </div>
    </div>
  `;
  
  els.mediaGrid.innerHTML = html;
  
  // Bind click navigate
  document.querySelectorAll("[data-album-tab]").forEach(card => {
    card.addEventListener("click", () => {
      navigateToTab(card.dataset.albumTab);
    });
  });

  // Bind mobile create album click
  const mobCreateBtn = document.querySelector("#mobileCreateAlbumCard");
  if (mobCreateBtn) {
    mobCreateBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      els.createAlbumDialog.showModal();
    });
  }
}

// Bind mobile bottom tab bar clicks (Library & Collections)
document.querySelectorAll("#mobileTabBar button").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.mobileTab) {
      navigateToTab(btn.dataset.mobileTab);
    }
  });
});

// Bind mobile Search button click to toggle search tab
const mobSearchBtn = document.querySelector("#mobileSearchBtn");
if (mobSearchBtn) {
  mobSearchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.currentTab === "search") {
      navigateToTab("photos");
    } else {
      navigateToTab("search");
    }
  });
}

// Bind scroll listener on gallery content to trigger scrolled-down morph
if (els.galleryScrollContainer) {
  els.galleryScrollContainer.addEventListener("scroll", () => {
    const scrollTop = els.galleryScrollContainer.scrollTop;
    const isScrolled = state.currentTab === "photos" && scrollTop > 40;
    document.body.classList.toggle("mobile-scrolled-down", isScrolled);
  });
}

// Bind left Library button click to scroll back to top smoothly
const leftLibBtn = document.querySelector("#mobileLeftLibBtn");
if (leftLibBtn) {
  leftLibBtn.addEventListener("click", () => {
    if (els.galleryScrollContainer) {
      els.galleryScrollContainer.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// Bind mobile segmented buttons clicks (Years/Months/Days/All)
document.querySelectorAll(".capsule-state-b button").forEach(btn => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.librarySeg;
    if (!mode) return;
    
    document.querySelectorAll(".capsule-state-b button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    state.libraryMode = mode;
    
    // Sync the desktop segmented control to match
    document.querySelectorAll("#librarySegmentedControl button").forEach(b => {
      b.classList.toggle("active", b.dataset.library === mode);
    });
    
    renderGallery();
  });
});

// Bind mobile header back button click
const mobBackBtn = document.querySelector("#mobileHeaderBackBtn");
if (mobBackBtn) {
  mobBackBtn.addEventListener("click", () => {
    const isLeaf = ["favorites", "recents", "hidden-media", "trash", "images-only", "videos-only", "screenshots", "shared", "places-map"].includes(state.currentTab) || state.currentTab.startsWith("album-") || ["settings", "upload", "admin"].includes(state.currentTab);
    if (isLeaf) {
      navigateToTab("collections");
    } else {
      navigateToTab("photos");
    }
  });
}

// ==========================================
// Phase 2: macOS Tahoe & iOS Photos Clone Logic
// ==========================================

const memoriesData = [
  {
    id: "mem-yosemite",
    title: "Yosemite & Muir Woods Trek",
    desc: "National Parks California",
    filter: item => ["Yosemite Valley, CA", "Muir Woods, CA"].includes(item.metadata?.location)
  },
  {
    id: "mem-hawaii",
    title: "Tropical Hawaii Escape",
    desc: "Maui & Oahu beaches",
    filter: item => ["Maui, Hawaii", "Oahu, Hawaii"].includes(item.metadata?.location)
  },
  {
    id: "mem-europe",
    title: "European Landscapes",
    desc: "Switzerland mountains & Greek islands",
    filter: item => ["Zermatt, Switzerland", "Oia, Greece"].includes(item.metadata?.location)
  },
  {
    id: "mem-cappadocia",
    title: "Cappadocia Balloon Flight",
    desc: "Historic Turkey exploration",
    filter: item => ["Cappadocia, Turkey"].includes(item.metadata?.location)
  }
];

const peopleData = [
  { name: "Sarah", id: "person-sarah", photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" },
  { name: "John", id: "person-john", photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" }
];

// Cinematic Memories Slideshow
let currentSlideshowIndex = 0;
let slideshowItems = [];
let slideshowTimerId = null;
let progressTimerId = null;
const SLIDE_DURATION = 4000;

function renderMemoriesView() {
  const container = els.mediaGrid;
  let html = `
    <div class="ios-albums-section">
      <h3 class="ios-albums-title">Cinematic Memories</h3>
      <div class="memories-grid">
  `;
  
  memoriesData.forEach(mem => {
    const items = state.media.filter(mem.filter).filter(item => !item.hidden && !item.trashed);
    if (items.length === 0) return;
    const coverItem = items[0];
    const coverUrl = mediaUrl(coverItem);
    
    html += `
      <div class="memory-card" data-memory-id="${mem.id}">
        <img class="memory-card-img" src="${coverUrl}" alt="${escapeHtml(mem.title)}" />
        <div class="memory-card-overlay">
          <h4 style="margin: 0; font-size: 1.25rem; font-weight: 800; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">${escapeHtml(mem.title)}</h4>
          <span style="font-size: 0.82rem; opacity: 0.9; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">${escapeHtml(mem.desc)} • ${items.length} items</span>
        </div>
      </div>
    `;
  });
  
  html += `
      </div>
    </div>
  `;
  container.innerHTML = html;
  
  container.querySelectorAll(".memory-card").forEach(card => {
    card.addEventListener("click", () => {
      const memId = card.dataset.memoryId;
      const mem = memoriesData.find(m => m.id === memId);
      if (mem) {
        const items = state.media.filter(mem.filter).filter(item => !item.hidden && !item.trashed);
        startCinematicSlideshow(mem.title, items);
      }
    });
  });
}

function startCinematicSlideshow(title, items) {
  if (items.length === 0) return;
  slideshowItems = items;
  currentSlideshowIndex = 0;
  
  els.memoriesSlideshow.classList.remove("hidden");
  els.slideshowTitle.textContent = title;
  
  els.closeSlideshowBtn.onclick = stopCinematicSlideshow;
  showNextSlide();
}

function showNextSlide() {
  if (slideshowTimerId) clearTimeout(slideshowTimerId);
  if (progressTimerId) clearInterval(progressTimerId);
  
  if (currentSlideshowIndex >= slideshowItems.length) {
    currentSlideshowIndex = 0;
  }
  
  const item = slideshowItems[currentSlideshowIndex];
  const url = mediaUrl(item);
  
  if (item.type === "photo") {
    els.slideshowContainer.innerHTML = `<img src="${url}" alt="${escapeHtml(item.title)}" />`;
  } else {
    els.slideshowContainer.innerHTML = `<video src="${url}" autoplay muted playsinline></video>`;
  }
  
  const dateStr = formatDate(mediaDate(item));
  const locationStr = item.metadata?.location || "";
  els.slideshowDate.textContent = `${locationStr} • ${dateStr}`;
  
  let start = Date.now();
  els.slideshowProgress.style.width = "0%";
  
  progressTimerId = setInterval(() => {
    let elapsed = Date.now() - start;
    let percent = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
    els.slideshowProgress.style.width = `${percent}%`;
    if (percent >= 100) {
      clearInterval(progressTimerId);
    }
  }, 16);
  
  currentSlideshowIndex++;
  slideshowTimerId = setTimeout(showNextSlide, SLIDE_DURATION);
}

function stopCinematicSlideshow() {
  if (slideshowTimerId) clearTimeout(slideshowTimerId);
  if (progressTimerId) clearInterval(progressTimerId);
  els.memoriesSlideshow.classList.add("hidden");
  els.slideshowContainer.innerHTML = "";
  els.slideshowProgress.style.width = "0%";
}

// Places Map View
function renderPlacesMapView() {
  const container = els.mediaGrid;
  const locations = [
    { name: "Yosemite", query: "Yosemite Valley, CA", top: "38%", left: "18%" },
    { name: "Muir Woods", query: "Muir Woods, CA", top: "34%", left: "15%" },
    { name: "Malibu", query: "Malibu, CA", top: "45%", left: "20%" },
    { name: "Hawaii", query: "Hawaii", top: "52%", left: "10%" },
    { name: "Switzerland", query: "Switzerland", top: "30%", left: "48%" },
    { name: "Cappadocia", query: "Cappadocia, Turkey", top: "35%", left: "56%" }
  ];
  
  let pinsHtml = "";
  locations.forEach(loc => {
    const items = state.media.filter(item => {
      if (item.hidden || item.trashed) return false;
      const val = `${item.metadata?.location || ""}`.toLowerCase();
      return val.includes(loc.name.toLowerCase()) || val.includes(loc.query.toLowerCase());
    });
    
    if (items.length === 0) return;
    
    const firstItem = items[0];
    const previewUrl = mediaUrl(firstItem);
    
    pinsHtml += `
      <div class="map-pin-cluster" style="position: absolute; top: ${loc.top}; left: ${loc.left}; transform: translate(-50%, -50%); cursor: pointer; z-index: 10;" data-query="${escapeHtml(loc.query)}">
        <div class="map-pin-badge" style="width: 54px; height: 54px; border-radius: 50%; overflow: hidden; border: 3px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.4); position: relative; transition: transform 0.2s;">
          ${firstItem.type === "photo" ? `<img src="${previewUrl}" style="width: 100%; height: 100%; object-fit: cover;" />` : `<video src="${previewUrl}" muted style="width: 100%; height: 100%; object-fit: cover;"></video>`}
          <div style="position: absolute; backdrop-filter: blur(4px); background: rgba(0, 122, 255, 0.85); color: #fff; font-size: 0.72rem; font-weight: 700; border-radius: 10px; padding: 1px 6px; bottom: -2px; right: -2px; border: 1px solid rgba(255,255,255,0.2);">
            ${items.length}
          </div>
        </div>
        <span class="map-pin-label" style="display: block; text-align: center; font-size: 0.72rem; font-weight: 600; color: #fff; background: rgba(0,0,0,0.6); padding: 2px 6px; border-radius: 4px; margin-top: 4px; white-space: nowrap; backdrop-filter: blur(4px);">${escapeHtml(loc.name)}</span>
      </div>
    `;
  });
  
  let html = `
    <div class="places-map-container" style="position: relative; width: 100%; height: calc(100vh - 140px); background: #11141a; border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--line);">
      <svg width="100%" height="100%" style="position: absolute; inset: 0; pointer-events: none; opacity: 0.15;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
      </svg>
      <div style="position: absolute; inset: 0; background: url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1920&q=80') no-repeat center center; background-size: cover; opacity: 0.25; filter: contrast(1.2) brightness(0.6) grayscale(1);"></div>
      <div style="position: absolute; top: 20px; left: 20px; z-index: 10; background: rgba(22, 28, 38, 0.7); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); padding: 12px 16px; border-radius: 12px; max-width: 280px; box-shadow: var(--shadow);">
        <h4 style="margin: 0 0 4px 0; font-size: 0.95rem; font-weight: 700;">Places Map</h4>
        <p style="margin: 0; font-size: 0.78rem; color: var(--muted); line-height: 1.3;">Photos and videos are grouped by their metadata GPS location settings. Click any cluster to open the photos taken there.</p>
      </div>
      ${pinsHtml}
    </div>
  `;
  container.innerHTML = html;
  
  container.querySelectorAll(".map-pin-cluster").forEach(pin => {
    pin.addEventListener("click", () => {
      const query = pin.dataset.query;
      els.searchInput.value = query;
      navigateToTab("photos");
      els.searchInput.dispatchEvent(new Event("input"));
    });
  });
}

// People Faces Grid Section
function renderPeopleSection() {
  let html = `
    <div class="ios-albums-section" style="margin-top: 32px; border-top: 1px solid var(--line); padding-top: 24px;">
      <h3 class="ios-albums-title" style="margin-bottom: 12px;">People</h3>
      <div class="people-grid">
  `;
  peopleData.forEach(p => {
    html += `
      <div class="people-card" data-person-name="${p.name}">
        <div class="people-avatar-circle">
          <img src="${p.photoUrl}" alt="${p.name}" />
        </div>
        <span style="font-size: 0.78rem; font-weight: 600; color: var(--text);">${p.name}</span>
      </div>
    `;
  });
  html += `
      </div>
    </div>
  `;
  return html;
}

function attachPeopleSectionListeners() {
  document.querySelectorAll(".people-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.dataset.personName;
      els.searchInput.value = name;
      els.searchInput.dispatchEvent(new Event("input"));
    });
  });
}

// Multi-Select Mode
function toggleMultiSelectMode() {
  state.multiSelectMode = !state.multiSelectMode;
  state.selectedMediaIds = [];
  
  els.multiSelectToggleBtn.textContent = state.multiSelectMode ? "Cancel" : "Select";
  els.multiSelectToggleBtn.classList.toggle("active", state.multiSelectMode);
  els.workspace.classList.toggle("select-active", state.multiSelectMode);
  
  if (state.multiSelectMode) {
    els.batchActionsBar.classList.remove("hidden");
    updateBatchCount();
  } else {
    els.batchActionsBar.classList.add("hidden");
  }
  
  document.querySelectorAll(".gallery-tile").forEach(tile => {
    tile.classList.remove("selected");
  });
}

function toggleTileSelection(itemId) {
  const index = state.selectedMediaIds.indexOf(itemId);
  if (index > -1) {
    state.selectedMediaIds.splice(index, 1);
  } else {
    state.selectedMediaIds.push(itemId);
  }
  
  const tile = document.querySelector(`.gallery-tile[data-open="${itemId}"]`);
  if (tile) {
    const isSelected = state.selectedMediaIds.includes(itemId);
    tile.classList.toggle("selected", isSelected);
  }
  
  updateBatchCount();
}

function updateBatchCount() {
  const count = state.selectedMediaIds.length;
  els.batchCountText.textContent = `${count} selected`;
  const batchBtns = els.batchActionsBar.querySelectorAll("button:not(#batchCancelBtn)");
  batchBtns.forEach(btn => btn.disabled = count === 0);
}

// Batch Actions
async function executeBatchFavorite() {
  if (state.selectedMediaIds.length === 0) return;
  const selectedItems = state.media.filter(m => state.selectedMediaIds.includes(m.id));
  const allFav = selectedItems.every(m => m.favorite);
  
  selectedItems.forEach(item => {
    item.favorite = !allFav;
  });
  save();
  showToast(allFav ? "Removed from Favorites" : "Added to Favorites");
  toggleMultiSelectMode();
  renderGallery();
}

async function executeBatchDelete() {
  if (state.selectedMediaIds.length === 0) return;
  const selectedItems = state.media.filter(m => state.selectedMediaIds.includes(m.id));
  
  if (state.currentTab === "trash") {
    if (confirm(`Are you sure you want to permanently delete these ${selectedItems.length} items?`)) {
      state.media = state.media.filter(m => !state.selectedMediaIds.includes(m.id));
      save();
      showToast("Permanently deleted items");
      toggleMultiSelectMode();
      renderGallery();
    }
  } else {
    selectedItems.forEach(item => {
      item.trashed = true;
    });
    save();
    showToast("Moved items to Recently Deleted");
    toggleMultiSelectMode();
    renderGallery();
  }
}

function executeBatchDownload() {
  if (state.selectedMediaIds.length === 0) return;
  if (!currentRole().download) {
    alert("Your role is not allowed to download.");
    return;
  }
  
  const selectedItems = state.media.filter(m => state.selectedMediaIds.includes(m.id));
  selectedItems.forEach((item, index) => {
    setTimeout(() => {
      downloadMedia(item.id);
    }, index * 250);
  });
  
  showToast(`Downloading ${selectedItems.length} items...`);
  toggleMultiSelectMode();
}

// Mobile Action Sheet
let actionSheetTargetId = null;

function openMobileActionSheet(itemId) {
  const item = state.media.find(m => m.id === itemId);
  if (!item) return;
  
  actionSheetTargetId = itemId;
  els.mobileActionSheet.showModal();
  
  const hasWrite = currentRole().write;
  if (els.sheetFavBtn) {
    els.sheetFavBtn.style.display = hasWrite ? "flex" : "none";
  }
  const deleteBtn = document.querySelector("#sheetDeleteBtn");
  if (deleteBtn && deleteBtn.parentElement) {
    deleteBtn.parentElement.style.display = hasWrite ? "block" : "none";
  }
  
  const isFav = item.favorite;
  if (els.sheetFavBtn) {
    els.sheetFavBtn.querySelector("span").textContent = isFav ? "Unfavorite" : "Favorite";
    els.sheetFavBtn.querySelector("i").setAttribute("data-lucide", isFav ? "heart-off" : "heart");
  }
  
  if (window.lucide) window.lucide.createIcons();
}

function closeMobileActionSheet() {
  els.mobileActionSheet.close();
  actionSheetTargetId = null;
}

// Touch Long Press
function attachLongPressListener(tile) {
  let pressTimer = null;
  const itemId = tile.dataset.open;
  
  function startPress(e) {
    if (state.multiSelectMode) return;
    if (e.target.closest("button") || e.target.closest(".card-menu-btn")) return;
    
    pressTimer = setTimeout(() => {
      if ("vibrate" in navigator) {
        navigator.vibrate(50);
      }
      openMobileActionSheet(itemId);
    }, 600);
  }
  
  function cancelPress() {
    if (pressTimer) clearTimeout(pressTimer);
  }
  
  tile.addEventListener("touchstart", startPress, { passive: true });
  tile.addEventListener("touchend", cancelPress);
  tile.addEventListener("touchmove", cancelPress);
  tile.addEventListener("mousedown", startPress);
  tile.addEventListener("mouseup", cancelPress);
  tile.addEventListener("mouseleave", cancelPress);
}

// Desktop Drag Marquee Selection
function initDragSelection() {
  const gridContainer = els.mediaGrid;
  let startX, startY;
  let selectionBox = null;
  let isDragging = false;
  let initialSelectedIds = [];
  
  gridContainer.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button") || e.target.closest(".tile-checkbox") || e.target.closest(".card-menu-btn") || e.target.closest(".people-card")) return;
    
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;
    initialSelectedIds = [...state.selectedMediaIds];
    
    function onMouseMove(moveEvt) {
      const dx = moveEvt.clientX - startX;
      const dy = moveEvt.clientY - startY;
      const distance = Math.sqrt(dx*dx + dy*dy);
      
      if (!isDragging && distance > 10) {
        isDragging = true;
        
        if (!state.multiSelectMode) {
          state.multiSelectMode = true;
          els.multiSelectToggleBtn.textContent = "Cancel";
          els.multiSelectToggleBtn.classList.add("active");
          els.workspace.classList.add("select-active");
          els.batchActionsBar.classList.remove("hidden");
          updateBatchCount();
          renderGallery();
        }
        
        selectionBox = document.createElement("div");
        selectionBox.className = "drag-selection-box";
        document.body.appendChild(selectionBox);
      }
      
      if (isDragging && selectionBox) {
        const x1 = Math.min(startX, moveEvt.clientX);
        const y1 = Math.min(startY, moveEvt.clientY);
        const x2 = Math.max(startX, moveEvt.clientX);
        const y2 = Math.max(startY, moveEvt.clientY);
        
        selectionBox.style.left = `${x1}px`;
        selectionBox.style.top = `${y1}px`;
        selectionBox.style.width = `${x2 - x1}px`;
        selectionBox.style.height = `${y2 - y1}px`;
        
        const boxRect = { left: x1, top: y1, right: x2, bottom: y2 };
        
        document.querySelectorAll(".gallery-tile").forEach(tile => {
          const tileRect = tile.getBoundingClientRect();
          const tileId = tile.dataset.open;
          
          const intersects = !(
            tileRect.right < boxRect.left ||
            tileRect.left > boxRect.right ||
            tileRect.bottom < boxRect.top ||
            tileRect.top > boxRect.bottom
          );
          
          if (intersects) {
            if (!state.selectedMediaIds.includes(tileId)) {
              state.selectedMediaIds.push(tileId);
            }
            tile.classList.add("selected");
          } else {
            if (!initialSelectedIds.includes(tileId)) {
              state.selectedMediaIds = state.selectedMediaIds.filter(id => id !== tileId);
              tile.classList.remove("selected");
            }
          }
        });
        
        updateBatchCount();
      }
    }
    
    function onMouseUp() {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      
      if (selectionBox) {
        selectionBox.remove();
        selectionBox = null;
      }
      
      if (isDragging) {
        isDragging = false;
      }
    }
    
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

function initPhase2Listeners() {
  if (els.multiSelectToggleBtn) {
    els.multiSelectToggleBtn.addEventListener("click", toggleMultiSelectMode);
  }
  if (els.batchCancelBtn) {
    els.batchCancelBtn.addEventListener("click", toggleMultiSelectMode);
  }
  if (els.batchFavBtn) {
    els.batchFavBtn.addEventListener("click", executeBatchFavorite);
  }
  if (els.batchDeleteBtn) {
    els.batchDeleteBtn.addEventListener("click", executeBatchDelete);
  }
  if (els.batchDownloadBtn) {
    els.batchDownloadBtn.addEventListener("click", executeBatchDownload);
  }
  
  // Sheet actions
  if (els.sheetFavBtn) {
    els.sheetFavBtn.addEventListener("click", () => {
      if (!actionSheetTargetId) return;
      const item = state.media.find(m => m.id === actionSheetTargetId);
      if (item) {
        item.favorite = !item.favorite;
        save();
        renderGallery();
        showToast(item.favorite ? "Added to Favorites" : "Removed from Favorites");
      }
      closeMobileActionSheet();
    });
  }
  if (els.sheetShareBtn) {
    els.sheetShareBtn.addEventListener("click", () => {
      if (!actionSheetTargetId) return;
      const shareUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + "?media=" + actionSheetTargetId;
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Link copied to clipboard!");
      }).catch(() => {
        alert("Failed to copy link");
      });
      closeMobileActionSheet();
    });
  }
  if (els.sheetDownloadBtn) {
    els.sheetDownloadBtn.addEventListener("click", () => {
      if (!actionSheetTargetId) return;
      downloadMedia(actionSheetTargetId);
      closeMobileActionSheet();
    });
  }
  if (els.sheetDeleteBtn) {
    els.sheetDeleteBtn.addEventListener("click", () => {
      if (!actionSheetTargetId) return;
      const item = state.media.find(m => m.id === actionSheetTargetId);
      if (item) {
        item.trashed = true;
        save();
        renderSidebarAlbums();
        renderGallery();
        showToast("Moved to Recently Deleted");
      }
      closeMobileActionSheet();
    });
  }
  if (els.sheetCancelBtn) {
    els.sheetCancelBtn.addEventListener("click", closeMobileActionSheet);
  }
  
  initDragSelection();
}

initPhase2Listeners();

save();
hydrateMedia();

window.state = state;
window.navigateToTab = navigateToTab;
window.openViewer = openViewer;
window.handleFiles = handleFiles;
