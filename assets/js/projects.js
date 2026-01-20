/*
  projects.js
  - Fetches data/projects.json
  - Renders project list (projects.html and featured on index.html)
  - Renders project detail (project.html?id=...)
*/
(function(){
  'use strict';
  const DATA_URL = 'data/projects.json';

  /* Utility: safe fetch JSON */
  async function loadProjects(){
    try{
      const resp = await fetch(DATA_URL, {cache: 'no-cache'});
      if(!resp.ok) throw new Error('Failed to fetch projects');
      const data = await resp.json();
      return Array.isArray(data)?data:[];
    }catch(e){
      console.error(e);
      return [];
    }
  }

  /* Render a card element */
  function createCard(project){
    const a = document.createElement('a');
    a.href = `project.html?id=${encodeURIComponent(project.project_id)}`;
    a.className = 'card';
    a.setAttribute('aria-label', project.project_name);

    const img = document.createElement('img');
    img.src = project.image_url || 'assets/img/placeholder.svg';
    img.alt = project.project_name || 'Project image';
    a.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = project.location || '';
    body.appendChild(meta);

    const h3 = document.createElement('h3');
    h3.textContent = project.project_name || 'Untitled Project';
    body.appendChild(h3);

    const p = document.createElement('p');
    p.textContent = project.short_desc || '';
    body.appendChild(p);

    const cta = document.createElement('div');
    cta.className = 'cta';
    const btn = document.createElement('a');
    btn.href = `project.html?id=${encodeURIComponent(project.project_id)}`;
    btn.textContent = 'View Details';
    cta.appendChild(btn);
    body.appendChild(cta);

    a.appendChild(body);
    return a;
  }

  /* Render projects grid on projects.html */
  async function renderProjectList(containerSelector){
    const container = document.querySelector(containerSelector);
    if(!container) return;
    container.innerHTML = '';
    const all = await loadProjects();
    const active = all.filter(p => (p.status||'').toLowerCase() === 'active');
    if(active.length === 0){
      container.innerHTML = '<p>No active projects at the moment.</p>';
      return;
    }
    active.forEach(p => container.appendChild(createCard(p)));
  }

  /* Render small featured set for home page (up to 3) */
  async function renderFeatured(containerSelector){
    const container = document.querySelector(containerSelector);
    if(!container) return;
    container.innerHTML = '';
    const all = await loadProjects();
    const active = all.filter(p => (p.status||'').toLowerCase() === 'active').slice(0,3);
    if(active.length === 0){
      container.innerHTML = '<p>No projects available.</p>';
      return;
    }
    active.forEach(p => container.appendChild(createCard(p)));
  }

  /* Read URL param */
  function getParam(name){
    return new URLSearchParams(window.location.search).get(name);
  }

  /* Render project detail */
  async function renderProjectDetail(containerSelector){
    const container = document.querySelector(containerSelector);
    if(!container) return;
    container.innerHTML = '';
    const id = getParam('id');
    if(!id){
      container.innerHTML = '<p>Project not specified. <a href="projects.html">Back to projects</a></p>';
      return;
    }
    const all = await loadProjects();
    const project = all.find(p => p.project_id === id);
    if(!project){
      container.innerHTML = `<p>Project not found. <a href="projects.html">Back to projects</a></p>`;
      return;
    }

    // Build detail layout
    const wrapper = document.createElement('article');
    wrapper.className = 'card';

    const img = document.createElement('img');
    img.src = project.image_url || 'assets/img/placeholder.svg';
    img.alt = project.project_name || 'Project image';
    wrapper.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h1');
    title.textContent = project.project_name;
    body.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = `${project.location || ''} ${project.price_from? ' • ' + project.price_from : ''}`;
    body.appendChild(meta);

    const desc = document.createElement('p');
    desc.textContent = project.full_desc || project.short_desc || '';
    body.appendChild(desc);

    // WhatsApp CTA
    const wa = document.createElement('a');
    const waText = project.whatsapp_msg || `Hi, I am interested in ${project.project_name}`;
    wa.href = `https://wa.me/60312345678?text=${encodeURIComponent(waText)}`;
    wa.target = '_blank'; wa.rel='noopener';
    wa.className = 'btn';
    wa.textContent = 'Chat via WhatsApp';
    body.appendChild(wa);

    // Embedded Microsoft Form (dynamically populate with project.form_project_name)
    const formTitle = document.createElement('h2');
    formTitle.textContent = 'Enquiry Form';
    formTitle.style.marginTop = '1rem';
    body.appendChild(formTitle);

    const iframe = document.createElement('iframe');
    const formBase = 'https://forms.office.com/Pages/ResponsePage.aspx?embedded=true';
    iframe.src = formBase;
    iframe.className = 'form-iframe';
    iframe.title = 'Project Enquiry Form';
    body.appendChild(iframe);

    wrapper.appendChild(body);
    container.appendChild(wrapper);
  }

  /* Initialize depending on page */
  document.addEventListener('DOMContentLoaded', function(){
    if(document.getElementById('projects-grid')){
      renderProjectList('#projects-grid');
    }
    if(document.getElementById('home-projects')){
      renderFeatured('#home-projects');
    }
    if(document.getElementById('project-detail')){
      renderProjectDetail('#project-detail');
    }
  });

  // Expose for debugging
  window._acme = {loadProjects, renderProjectList, renderProjectDetail};
})();