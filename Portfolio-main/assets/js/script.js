'use strict';

/* Toggle helper */
const elementToggleFunc = (elem) => elem.classList.toggle('active');

/* Sidebar */
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
if (sidebarBtn) sidebarBtn.addEventListener('click', () => elementToggleFunc(sidebar));

/* Testimonials modal (kept for compatibility) */
const modalContainer = document.querySelector('[data-modal-container]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const overlay = document.querySelector('[data-overlay]');
const testimonialsModalFunc = () => {
  if (!modalContainer || !overlay) return;
  modalContainer.classList.toggle('active');
  overlay.classList.toggle('active');
};
if (modalCloseBtn) modalCloseBtn.addEventListener('click', testimonialsModalFunc);
if (overlay) overlay.addEventListener('click', testimonialsModalFunc);

/* Contact form enable/disable */
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');
if (form && formInputs && formBtn) {
  formInputs.forEach(inp => {
    inp.addEventListener('input', () => {
      if (form.checkValidity()) formBtn.removeAttribute('disabled');
      else formBtn.setAttribute('disabled', '');
    });
  });
}

/* Page navigation */
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');
navigationLinks.forEach((btn) => {
  btn.addEventListener('click', function () {
    const target = this.textContent.trim().toLowerCase();
    pages.forEach((page, idx) => {
      const isActive = page.dataset.page === target;
      page.classList.toggle('active', isActive);
      navigationLinks[idx].classList.toggle('active', isActive);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* Typing effect for hero subtitle */
(function typingEffect(){
  const target = document.getElementById('typeTarget');
  if (!target) return;
  const phrases = [
    'Java Developer',
    'Spring Boot Enthusiast',
    'Backend Developer',
    'API & SQL Builder'
  ];
  let p = 0, i = 0, deleting = false;

  function tick(){
    const full = phrases[p];
    if (!deleting) {
      target.textContent = full.slice(0, ++i);
      if (i === full.length) { deleting = true; setTimeout(tick, 1200); return; }
    } else {
      target.textContent = full.slice(0, --i);
      if (i === 0) { deleting = false; p = (p + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 60 : 90);
  }
  tick();
})();

/* Project modal data (FIXED relative image paths) */
const projectData = {
  quizApp: {
    title: 'QuizApp',
    image: './assets/images/QuizAppPng.png',
    description: 'Spring Boot–based quiz platform with REST APIs for creating, managing, and submitting quizzes. Supports scoring, multiple question types, and seamless integration with other services using Feign Client.',
    tech: 'Java, Spring Boot, MySQL, Feign Client',
    link: 'https://github.com/CharanLucky1829/quizapp'
  },
  taskManager: {
    title: 'Task Manager',
    image: './assets/images/TaskManagerPng.png',
    description: 'To-do & task tracking web app with auth and persistent storage.',
    tech: 'Java, Spring Boot, Thymeleaf, PostgreSQL',
    link: 'https://github.com/CharanLucky1829/TaskManager.git'
  },
  WebScrapper: {
    title: 'Web Scrapper',
    image: './assets/images/WebScrapperPng.png',
    description: 'Automated web scraping tool to extract and structure data from websites. Uses Jsoup and Spring Boot to parse, store, and analyze large volumes of web content efficiently.',
    tech: 'Java, JSoup, Spring Boot',
    link: 'https://github.com/anilmynam85-cmyk/webSrapper.git'
  },
  DVSUEB: {
  title: 'Decentralized Voting System Using Ethereum Blockchain',
  image: './assets/images/DVSUEBpng.jpg',
  description: 'A secure and transparent voting platform built on Ethereum blockchain. The system leverages smart contracts to ensure votes cannot be altered or tampered with after submission. It provides end-to-end verifiability, meaning voters can confirm their vote was counted without compromising privacy.',
  tech: `
        Frontend: JavaScript, Web3.js, HTML, CSS 
        Backend: Ethereum Smart Contracts (Solidity) 
        Blockchain: Ethereum (Ganache for local development) 
        Tools: MetaMask, Truffle, VS Code IDE`,
  link: 'https://github.com/CharanLucky1829/Decentralized-Voting-System-Using-Etherium-Blockchain.git'
},

  BugTracker: {
  title: 'Bug Tracker',
  image: './assets/images/BugtrackerSS.png',
  description: 'The Bug Tracker is a lightweight issue management system designed for software development teams. It enables testers and developers to report, track, and resolve bugs in a structured way, eliminating the chaos of managing issues through chat or spreadsheets.',
  tech: 'Java, Spring Boot, MySQL',
  link: 'https://github.com/CharanLucky1829/bug-tracker'
},
  CWWS: {
    title: 'Contractor Workers Wages Sheet',
    image: './assets/images/CWWS.png',
    description: 'The Contractor Workers Wages Sheet is a payroll and workforce management solution tailored for contractors and small organizations that employ daily wage workers. It simplifies the complex process of tracking attendance, calculating wages, and handling payouts.',
    tech: 'Java, Spring Boot, MySQL',
    link: 'https://github.com/yourusername/cwws'
  }
};

window.openModal = function (projectKey) {
  const project = projectData[projectKey];
  if (!project) return;
  document.getElementById('modalTitle').innerText = project.title;
  document.getElementById('modalImage').src = project.image;
  document.getElementById('modalDescription').innerText = project.description;
  document.getElementById('modalTech').innerText = project.tech;
  document.getElementById('modalLink').href = project.link;
  document.getElementById('projectModal').style.display = 'block';
};

window.closeModal = function () {
  document.getElementById('projectModal').style.display = 'none';
};


function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll("article").forEach(sec => sec.classList.remove("active"));

  // Show clicked section
  document.getElementById(sectionId).classList.add("active");

  // Update navbar active link
  document.querySelectorAll(".navbar-link").forEach(link => link.classList.remove("active"));
  const clickedLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
  if (clickedLink) {
    clickedLink.classList.add("active");
  }
}

(function(){
   emailjs.init("UPGy2kIWcVTG2wIa5");  // ✅ paste your actual Public Key here
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("service_k3ur1g7", "template_s91564n", this)
    .then(() => {
      alert("Message Sent!");
    }, (err) => {
      alert("Failed to send message\n" + JSON.stringify(err));
    });
});
