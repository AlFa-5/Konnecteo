import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { ParkWorld } from './scene/World.js';

async function startApp() {
const app = document.querySelector('#app');
const $ = (selector) => document.querySelector(selector);
const panel = $('#info-panel');
const title = $('#panel-title');
const subtitle = $('#panel-subtitle');
const category = $('#panel-category');
const description = $('#panel-description');
const facts = $('#panel-facts');
const tags = $('#panel-tags');
const emoji = $('#panel-emoji');
const visualTag = $('#panel-visual-tag');
const searchInput = $('#park-search');
const resultsBox = $('#search-results');
const status = $('#scene-status');
const toast = $('#toast');

const dataFiles = ['zones', 'buildings', 'plants', 'animals'];
const loaded = await Promise.all(dataFiles.map(async (file) => {
  const response = await fetch(`/data/${file}.json`);
  if (!response.ok) throw new Error(`Impossible de charger ${file}.json`);
  return [file, await response.json()];
}));
const data = Object.fromEntries(loaded);
const lookup = Object.fromEntries(dataFiles.map((key) => [key, new Map(data[key].map((item) => [item.id, item]))]));

let world;
let selected = null;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
}

function detailFor(meta) {
  if (!meta) return null;
  if (meta.entityType === 'zone') return lookup.zones.get(meta.entityId) ?? null;
  if (meta.entityType === 'building') return lookup.buildings.get(meta.entityId) ?? null;
  if (meta.entityType === 'plant') return lookup.plants.get(meta.plantKey) ?? null;
  if (meta.entityType === 'animal') return lookup.animals.get(meta.animalKey) ?? null;
  return null;
}

function plantFacts(item) {
  return [
    { label: 'Nom scientifique', value: item.scientificName },
    { label: 'Famille', value: item.family },
    { label: 'Origine', value: item.origin },
    { label: 'Hauteur', value: item.height },
    { label: 'Type', value: item.type }
  ].filter((fact) => fact.value);
}

function renderFacts(item, type) {
  facts.replaceChildren();
  const rows = item.facts ?? (type === 'plant' ? plantFacts(item) : []);
  for (const fact of rows.slice(0, 5)) {
    const row = document.createElement('div');
    row.className = 'fact-row';
    const label = document.createElement('span');
    label.textContent = fact.label;
    const value = document.createElement('strong');
    value.textContent = fact.value;
    row.append(label, value);
    facts.append(row);
  }
}

function showDetails(item, type, id) {
  if (!item) return;
  selected = { item, type, id };
  category.textContent = item.category ?? (type === 'plant' ? 'BOTANIQUE · VÉGÉTAL' : type.toUpperCase());
  title.textContent = item.name;
  subtitle.textContent = item.subtitle ?? item.scientificName ?? 'Repère de la visite virtuelle';
  description.textContent = item.description ?? '';
  emoji.textContent = item.emoji ?? (type === 'plant' ? '🌿' : '✦');
  visualTag.textContent = type === 'plant' ? 'COLLECTION VÉGÉTALE' : type === 'building' ? 'PAVILLON DU PARC' : type === 'animal' ? 'FAUNE · ILLUSTRATION' : 'REPÈRE DU PARC';
  renderFacts(item, type);
  tags.replaceChildren();
  for (const text of item.tags ?? []) {
    const pill = document.createElement('span');
    pill.className = 'tag-pill';
    pill.textContent = text;
    tags.append(pill);
  }
  if (type === 'plant' && item.particularities) {
    const note = document.createElement('p');
    note.className = 'particularity-note';
    note.textContent = `À retenir · ${item.particularities}`;
    tags.append(note);
  }
  panel.hidden = false;
  app.classList.add('panel-open');
  status.textContent = item.name;
}

function onWorldSelection({ id, meta }) {
  const item = detailFor(meta);
  if (!item) {
    showToast('Cette partie de la maquette est décorative. Choisissez un repère pour voir sa fiche.');
    return;
  }
  showDetails(item, meta.entityType, id);
}

world = new ParkWorld($('#scene-container'), data.zones, onWorldSelection);
status.textContent = `${world.treeCount} arbres · ${world.entities.size} repères interactifs`;

const dockItems = [
  { id: 'zone-entree', label: 'Entrée', icon: '⌂' },
  { id: 'building-museum', label: 'Musée', icon: '▤' },
  { id: 'zone-lac', label: 'Lac', icon: '◉' },
  { id: 'zone-lemuriens', label: 'Lémuriens', icon: '⌁' },
  { id: 'zone-oiseaux', label: 'Oiseaux', icon: '⌁' },
  { id: 'zone-botanique', label: 'Jardin', icon: '✿' },
  { id: 'zone-reptiles', label: 'Reptiles', icon: '◒' },
  { id: 'building-information', label: 'Infos', icon: 'i' }
];
for (const item of dockItems) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zone-button';
  button.setAttribute('aria-label', `Explorer ${item.label}`);
  button.innerHTML = `<span class="zone-button-icon" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
  button.addEventListener('click', () => {
    world.selectEntity(item.id);
    world.focusEntity(item.id);
    document.querySelectorAll('.zone-button').forEach((node) => node.classList.remove('active'));
    button.classList.add('active');
  });
  $('#zone-buttons').append(button);
}

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
}

const searchEntries = [
  ...data.zones.map((item) => ({ item, type: 'zone', id: item.id, target: item.id, text: `${item.name} ${item.subtitle} ${item.tags?.join(' ')}` })),
  ...data.buildings.map((item) => ({ item, type: 'building', id: item.id, target: item.id, text: `${item.name} ${item.location} ${item.tags?.join(' ')}` })),
  ...data.plants.map((item) => ({ item, type: 'plant', id: item.id, target: world.findEntityIdByDataKey(item.id, 'plantKey'), text: `${item.name} ${item.scientificName} ${item.family} ${item.origin}` })),
  ...data.animals.map((item) => ({ item, type: 'animal', id: item.id, target: world.findEntityIdByDataKey(item.id, 'animalKey'), text: `${item.name} ${item.scientificName} ${item.tags?.join(' ')}` }))
];

function renderSearchResults(query) {
  resultsBox.replaceChildren();
  if (!query.trim()) {
    resultsBox.hidden = true;
    return;
  }
  const needle = normalize(query.trim());
  const matches = searchEntries.filter((entry) => normalize(`${entry.item.name} ${entry.text}`).includes(needle)).slice(0, 6);
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = 'Aucun repère trouvé. Essayez « lac », « baobab » ou « musée ».';
    resultsBox.append(empty);
  } else {
    for (const entry of matches) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-result';
      const mark = document.createElement('span');
      mark.className = 'result-mark';
      mark.textContent = entry.item.emoji ?? (entry.type === 'plant' ? '🌿' : '◎');
      const copy = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = entry.item.name;
      const sub = document.createElement('small');
      sub.textContent = entry.item.category ?? entry.item.scientificName ?? 'Repère du parc';
      copy.append(name, sub);
      button.append(mark, copy);
      button.addEventListener('click', () => {
        showDetails(entry.item, entry.type, entry.target ?? entry.id);
        if (entry.target) {
          world.selectEntity(entry.target);
          world.focusEntity(entry.target);
        }
        resultsBox.hidden = true;
        searchInput.value = '';
        searchInput.blur();
      });
      resultsBox.append(button);
    }
  }
  resultsBox.hidden = false;
}

searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') resultsBox.hidden = true;
  if (event.key === 'Enter') resultsBox.querySelector('.search-result')?.click();
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.searchbox')) resultsBox.hidden = true;
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape') {
    $('#map-modal').hidden = true;
    resultsBox.hidden = true;
  }
});

$('#zoom-in').addEventListener('click', () => world.zoom(0.82));
$('#zoom-out').addEventListener('click', () => world.zoom(1.22));
$('#reset-camera').addEventListener('click', () => {
  world.resetCamera();
  document.querySelectorAll('.zone-button').forEach((node) => node.classList.remove('active'));
  status.textContent = `${world.treeCount} arbres · vue d’ensemble`;
});
$('#aerial-view').addEventListener('click', () => {
  const id = selected?.id ?? 'zone-lac';
  world.focusEntity(id, true);
});
$('#focus-selection').addEventListener('click', () => {
  if (selected) world.focusEntity(selected.id);
});
$('#close-panel').addEventListener('click', () => {
  panel.hidden = true;
  app.classList.remove('panel-open');
  status.textContent = 'Cliquez sur un lieu pour ouvrir sa fiche';
});
$('#map-button').addEventListener('click', () => { $('#map-modal').hidden = false; });
$('#close-map').addEventListener('click', () => { $('#map-modal').hidden = true; });
$('#map-modal').addEventListener('click', (event) => {
  if (event.target === $('#map-modal')) $('#map-modal').hidden = true;
});
$('#fullscreen-button').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch {
    showToast('Le mode plein écran n’est pas disponible dans ce navigateur.');
  }
});

showToast('La maquette est prête · sélectionnez un lieu pour l’explorer.');
}

startApp().catch((error) => {
  console.error(error);
  const container = document.querySelector('#scene-container');
  container.textContent = 'La maquette 3D n’a pas pu se charger. Vérifiez les fichiers JSON et les dépendances, puis rechargez la page.';
  container.style.cssText = 'display:grid;place-items:center;padding:24px;color:#315b46;font:600 15px sans-serif;text-align:center';
});
