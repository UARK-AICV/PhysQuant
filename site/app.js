const families = {
  understanding: {
    description: 'Identify objects by physical measurements, metric relationships, and numerical constraints.',
    tasks: [
      ['ou', 'Object Understanding', 'Distinguish objects through dimensions, surface area, volume, and structural measurements.', 'Pick up the block with a length of 20 cm.'],
      ['ru', 'Relational Understanding', 'Ground metric positions, distances, clearances, and orientations relative to other objects.', 'Pick up the block whose center is 25 cm from the center of the blue block.'],
      ['qcg', 'Quantitative Constraint Grounding', 'Find objects that satisfy intervals, thresholds, tolerances, or multiple numerical conditions.', 'Pick up the block with a height between 15 and 20 cm.']
    ]
  },
  control: {
    description: 'Translate numerical instructions into accurate object poses and constrained motion.',
    tasks: [
      ['st', 'Spatial Transformation', 'Execute metric translations and angular rotations while preserving specified pose constraints.', 'Rotate the block 90° counterclockwise around the vertical axis.'],
      ['tp', 'Target Placement', 'Place objects at precise coordinates or at measured offsets from reference objects.', 'Place the block 20 cm to the right of the red block.'],
      ['cm', 'Constrained Motion', 'Follow quantitative waypoints, preserve orientation, and maintain obstacle clearance.', 'Move the block to the tray while maintaining at least 10 cm clearance from the obstacle.']
    ]
  },
  planning: {
    description: 'Coordinate multiple actions while maintaining quantitative goals and dependencies.',
    tasks: [
      ['sap', 'Sequencing and Allocation Planning', 'Order and distribute objects according to numerical attributes and dimensional thresholds.', 'Arrange the blocks of heights 12, 16, and 20 cm from left to right in ascending order.'],
      ['cp', 'Constructive Planning', 'Assemble objects into structures with specified dimensions and geometric relationships.', 'Stack the blocks to construct a tower with a total height of 40 cm.'],
      ['fdp', 'Feedback-Driven Planning', 'Adapt subsequent actions to the measurements and physical states achieved by earlier steps.', 'Add blocks to the stack until its total height reaches at least 40 cm.']
    ]
  }
};
let category = 'understanding';
const observation = document.querySelector('#observation');
const grid = document.querySelector('#task-grid');
function renderTasks() {
  const view = observation.value;
  const viewName = observation.selectedOptions[0].textContent;
  grid.replaceChildren(...families[category].tasks.map(([id, name, description, instruction]) => {
    const card = document.createElement('article');
    card.className = 'task-card';
    const image = document.createElement('img');
    image.src = view === 'illustration' ? `assets/${id}_illustration.webp` : `assets/${id}1_${view}.webp`;
    image.alt = `${name}: representative ${viewName.toLowerCase()} observation from PhysQuant.`;
    image.width = 640;
    image.height = 480;
    image.loading = 'lazy';
    const body = document.createElement('div');
    body.className = 'task-card-body';
    const heading = document.createElement('h3');
    heading.textContent = name;
    const text = document.createElement('p');
    text.textContent = description;
    const quote = document.createElement('blockquote');
    quote.textContent = `“${instruction}”`;
    body.append(heading, text, quote);
    card.append(image, body);
    return card;
  }));
  document.querySelector('#task-description').textContent = families[category].description;
}
document.querySelectorAll('[data-category]').forEach(button => {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    document.querySelectorAll('[data-category]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderTasks();
  });
});
observation.addEventListener('change', renderTasks);
renderTasks();
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const citation = document.querySelector('#citation');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    status.textContent = 'BibTeX copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C or Command+C to copy.';
  }
});

// Keep real stills as fallbacks; attach native video players only for supplied clips.
Object.entries(window.PHYSQUANT_MEDIA || {}).forEach(([slot, media]) => {
  if (!media.src) return;
  const container = document.querySelector(`[data-media-slot="${slot}"]`);
  if (!container) return;
  const fallback = [...container.childNodes].map(node => node.cloneNode(true));
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.poster = media.poster;
  video.setAttribute('aria-label', media.label);
  const source = document.createElement('source');
  source.src = media.src;
  source.type = media.type || 'video/mp4';
  video.append(source);
  if (media.captions) {
    const track = document.createElement('track');
    track.kind = 'captions';
    track.src = media.captions;
    track.srclang = 'en';
    track.label = 'English';
    video.append(track);
  }
  const status = document.querySelector(`[data-media-status="${slot}"]`);
  if (status) status.textContent = 'Demonstration video';
  const note = document.querySelector(`[data-media-note="${slot}"]`);
  if (note) note.hidden = true;
  const restoreStill = () => {
    container.replaceChildren(...fallback);
    if (status) status.textContent = 'Video unavailable · still shown';
    if (note) note.hidden = false;
    const demoNote = document.querySelector('[data-media-note="demos"]');
    if (demoNote) demoNote.hidden = false;
  };
  video.addEventListener('error', restoreStill, { once: true });
  source.addEventListener('error', restoreStill, { once: true });
  container.replaceChildren(video);
});

const demoNote = document.querySelector('[data-media-note="demos"]');
if (demoNote && ['understanding', 'control', 'planning'].every(slot => window.PHYSQUANT_MEDIA?.[slot]?.src)) {
  demoNote.hidden = true;
}

// Keep both navigation layouts and the reading indicator in sync with the page.
if (typeof window.requestAnimationFrame === 'function') {
  const links = [...document.querySelectorAll('.toc a, .nav-links a')];
  const sections = [...new Set(links.map(link => document.querySelector(link.getAttribute('href'))))].filter(Boolean);
  const progress = document.querySelector('#reading-progress');
  let scheduled = false;
  const updateReadingPosition = () => {
    const offset = window.matchMedia('(min-width: 1280px)').matches ? 64 : 140;
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= offset) current = section;
    });
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    if (distance > 0 && window.scrollY >= distance - 2) current = sections[sections.length - 1];
    links.forEach(link => {
      if (link.getAttribute('href') === `#${current.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
    scheduled = false;
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateReadingPosition);
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  if ('ResizeObserver' in window) new window.ResizeObserver(scheduleUpdate).observe(document.body);
  scheduleUpdate();
}

// Keep the nine-video gallery quiet until requested and play one clip at a time.
const rolloutVideos = [...document.querySelectorAll('.rollout-video')];
rolloutVideos.forEach(video => {
  video.addEventListener('play', () => {
    rolloutVideos.forEach(other => { if (other !== video && !other.paused) other.pause(); });
  });
  const showVideoError = () => {
    const card = video.closest('.rollout-card');
    if (!video.isConnected) return;
    const still = document.createElement('img');
    still.src = video.getAttribute('poster');
    still.alt = `${card.querySelector('h4').textContent} — video preview`;
    video.replaceWith(still);
    card.querySelector('.rollout-error').hidden = false;
  };
  video.addEventListener('error', showVideoError, { once: true });
  video.querySelector('source').addEventListener('error', showVideoError, { once: true });
});
