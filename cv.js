'use strict';

document.addEventListener('DOMContentLoaded', function () {

  const raw = sessionStorage.getItem('cv_data');
  if (!raw) { window.location.href = 'index.html'; return; }

  const data  = JSON.parse(raw);
  const photo = sessionStorage.getItem('cv_photo');

  // Photo
  if (photo) {
    document.getElementById('cv-photo-img').src = photo;
    document.getElementById('cv-photo-img').style.display = 'block';
    document.getElementById('cv-photo-placeholder').style.display = 'none';
  }

  // Name & Title
  setText('cv-name',  data.name     || 'Your Name');
  setText('cv-title', data.jobtitle || 'Professional');

  // Meta contacts
  let meta = '';
  if (data.phone) meta += metaItem(iconPhone(), data.phone);
  if (data.email) meta += metaItem(iconEmail(), data.email);
  setHTML('cv-meta', meta);

  // Address
  if (data.address) {
    setText('cv-address', data.address);
  } else {
    document.getElementById('block-address').style.display = 'none';
  }

  // Links
  let links = '';
  if (data.facebook) links += link(iconFB(),  'Facebook',  data.facebook);
  if (data.linkedin) links += link(iconLI(),  'LinkedIn',  data.linkedin);
  if (data.github)   links += link(iconGH(),  'GitHub',    data.github);
  if (data.website)  links += link(iconWeb(), 'Portfolio', data.website);
  if (links) {
    setHTML('cv-links', links);
  } else {
    document.getElementById('block-links').style.display = 'none';
  }

  // Objective
  if (data.objective) {
    setText('cv-objective', data.objective);
  } else {
    document.getElementById('block-objective').style.display = 'none';
  }

  // Experience
  const expEl = document.getElementById('cv-exp');
  if (data.experience && data.experience.length) {
    expEl.innerHTML = data.experience.map(e => {
      const period = [e.from, e.to].filter(Boolean).join(' – ');
      return `<div class="exp-item">
        <div class="exp-title">${esc(e.title || 'Position')}</div>
        ${e.company ? `<div class="exp-company">${esc(e.company)}</div>` : ''}
        ${period    ? `<div class="exp-period">📅 ${esc(period)}</div>`  : ''}
        ${e.desc    ? `<div class="exp-desc">${esc(e.desc)}</div>`       : ''}
      </div>`;
    }).join('');
  } else {
    expEl.innerHTML = '<p class="empty-note">No experience added.</p>';
  }

  // Education
  const eduEl = document.getElementById('cv-edu');
  if (data.education && data.education.length) {
    eduEl.innerHTML = data.education.map(e => `
      <div class="edu-item">
        <div class="edu-degree">${esc(e.degree || 'Qualification')}</div>
        ${e.inst ? `<div class="edu-inst">${esc(e.inst)}</div>`   : ''}
        ${e.year ? `<div class="edu-period">📅 ${esc(e.year)}</div>` : ''}
        ${e.gpa  ? `<div class="edu-gpa">📊 ${esc(e.gpa)}</div>`  : ''}
      </div>`).join('');
  } else {
    eduEl.innerHTML = '<p class="empty-note">No qualifications added.</p>';
  }

});

// Helpers
function setText(id, v) { const e = document.getElementById(id); if(e) e.textContent = v; }
function setHTML(id, v) { const e = document.getElementById(id); if(e) e.innerHTML   = v; }
function esc(s) { const d=document.createElement('div'); d.textContent=s; return d.innerHTML; }
function metaItem(icon, text) { return `<div class="meta-item">${icon}<span>${esc(text)}</span></div>`; }
function link(icon, label, href) { return `<a href="${esc(href)}" target="_blank" rel="noopener">${icon}${esc(label)}</a>`; }

// Icons
function iconPhone(){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;}
function iconEmail(){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;}
function iconFB(){return`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;}
function iconLI(){return`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;}
function iconGH(){return`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;}
function iconWeb(){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;}