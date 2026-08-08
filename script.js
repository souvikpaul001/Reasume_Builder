'use strict';

// PHOTO UPLOAD
const photoInput       = document.getElementById('photo-input');
const photoImg         = document.getElementById('photo-img');
const photoPlaceholder = document.querySelector('.photo-placeholder');

photoInput.addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    photoImg.src = e.target.result;
    photoImg.style.display = 'block';
    photoPlaceholder.style.display = 'none';
    sessionStorage.setItem('cv_photo', e.target.result);
  };
  reader.readAsDataURL(file);
});

// WORK EXPERIENCE
let expCount = 0;
const expList = document.getElementById('exp-list');

function addExperience(data) {
  data = data || {};
  expCount++;
  const id = 'exp-' + expCount;
  const div = document.createElement('div');
  div.className = 'entry-item';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" data-target="${id}">×</button>
    <div class="grid-2" style="padding-right:2.2rem;">
      <div class="field">
        <label>Job Title <span class="req">*</span></label>
        <input type="text" class="exp-title" placeholder="e.g. Software Engineer" value="${esc(data.title||'')}">
      </div>
      <div class="field">
        <label>Company Name <span class="req">*</span></label>
        <input type="text" class="exp-company" placeholder="e.g. TCS, Infosys" value="${esc(data.company||'')}">
      </div>
      <div class="field">
        <label>Start Date</label>
        <input type="text" class="exp-from" placeholder="Jan 2020" value="${esc(data.from||'')}">
      </div>
      <div class="field">
        <label>End Date</label>
        <input type="text" class="exp-to" placeholder="Dec 2022 or Present" value="${esc(data.to||'')}">
      </div>
      <div class="field col-full">
        <label>Key Responsibilities</label>
        <textarea class="exp-desc" placeholder="Describe your role and accomplishments...">${esc(data.desc||'')}</textarea>
      </div>
    </div>`;
  expList.appendChild(div);
  div.querySelector('.remove-btn').addEventListener('click', function () {
    removeEntry(this.dataset.target);
  });
}

// EDUCATION
let eduCount = 0;
const eduList = document.getElementById('edu-list');

function addEducation(data) {
  data = data || {};
  eduCount++;
  const id = 'edu-' + eduCount;
  const div = document.createElement('div');
  div.className = 'entry-item';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" data-target="${id}">×</button>
    <div class="grid-2" style="padding-right:2.2rem;">
      <div class="field">
        <label>Degree / Certificate <span class="req">*</span></label>
        <input type="text" class="edu-degree" placeholder="e.g. B.Tech Computer Science" value="${esc(data.degree||'')}">
      </div>
      <div class="field">
        <label>Institution / School <span class="req">*</span></label>
        <input type="text" class="edu-inst" placeholder="e.g. IIT Delhi" value="${esc(data.inst||'')}">
      </div>
      <div class="field">
        <label>Year / Period</label>
        <input type="text" class="edu-year" placeholder="2018 – 2022" value="${esc(data.year||'')}">
      </div>
      <div class="field">
        <label>GPA / Percentage</label>
        <input type="text" class="edu-gpa" placeholder="e.g. 8.5 CGPA / 85%" value="${esc(data.gpa||'')}">
      </div>
    </div>`;
  eduList.appendChild(div);
  div.querySelector('.remove-btn').addEventListener('click', function () {
    removeEntry(this.dataset.target);
  });
}

function removeEntry(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.opacity = '0';
  el.style.transform = 'scale(0.96)';
  el.style.transition = 'all 0.2s ease';
  setTimeout(() => el.remove(), 200);
}

// GENERATE CV
document.getElementById('generate-btn').addEventListener('click', function () {
  const data = {
    name:       val('name'),
    jobtitle:   val('jobtitle'),
    phone:      val('phone'),
    email:      val('email'),
    address:    val('address'),
    facebook:   val('facebook'),
    linkedin:   val('linkedin'),
    github:     val('github'),
    website:    val('website'),
    objective:  val('objective'),
    experience: collectExp(),
    education:  collectEdu(),
  };
  sessionStorage.setItem('cv_data', JSON.stringify(data));
  window.location.href = 'cv.html';
});

function collectExp() {
  return [...expList.querySelectorAll('.entry-item')].map(item => ({
    title:   item.querySelector('.exp-title').value.trim(),
    company: item.querySelector('.exp-company').value.trim(),
    from:    item.querySelector('.exp-from').value.trim(),
    to:      item.querySelector('.exp-to').value.trim(),
    desc:    item.querySelector('.exp-desc').value.trim(),
  })).filter(e => e.title || e.company);
}

function collectEdu() {
  return [...eduList.querySelectorAll('.entry-item')].map(item => ({
    degree: item.querySelector('.edu-degree').value.trim(),
    inst:   item.querySelector('.edu-inst').value.trim(),
    year:   item.querySelector('.edu-year').value.trim(),
    gpa:    item.querySelector('.edu-gpa').value.trim(),
  })).filter(e => e.degree || e.inst);
}

function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function esc(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ADD BUTTONS
document.getElementById('add-exp-btn').addEventListener('click', () => addExperience());
document.getElementById('add-edu-btn').addEventListener('click', () => addEducation());

// Default entries
addExperience();
addEducation();