(function () {
  'use strict';

  if (window.__AZWA_PORTFOLIO_READY__) return;
  window.__AZWA_PORTFOLIO_READY__ = true;

  document.documentElement.classList.add('js-enabled');

  var EMAIL = 'azwachowdhury67@gmail.com';
  // Set to a real CV PDF path once provided (e.g. './assets/Azwa_CV.pdf')
  var CV_FILE_URL = null;

  var PROJECTS_DATA = {
    'warehouse-ai': {
      kicker: 'Project 04 · Featured AI Work · Artificial Intelligence · Simulation',
      title: 'AI Warehouse Robot Simulation',
      image: './assets/images/project_warehouse_ai_1796386710171.jpg',
      alt: 'Isometric warehouse grid visualization showing an autonomous robot following an optimal A* search path past storage shelves and obstacles toward a packing station',
      description:
        'An Artificial Intelligence-based warehouse robot simulation developed using Python and Pygame. The project demonstrates how an intelligent robot navigates a warehouse environment, finds suitable paths, avoids obstacles and completes assigned tasks using different AI search algorithms.',
      highlights: [
        'Warehouse grid environment with autonomous robot navigation',
        'Pathfinding and obstacle avoidance across storage shelves',
        'Visual simulation using Pygame with BFS, DFS, UCS, Greedy Best-First, and A* Search',
      ],
      technologies: 'Python · Pygame · Artificial Intelligence · Search Algorithms',
      hasSimulator: true,
    },
    smartstudy: {
      kicker: 'Project 01 · Web Application · EdTech',
      title: 'SmartStudy – Student Learning & Collaboration Platform',
      image: './assets/images/project_smartstudy_1796386707612.jpg',
      alt: 'SmartStudy dark interface showcasing shared study notes, flashcards, quiz progress, and study group discussions',
      description:
        'SmartStudy is a student learning and collaboration platform designed to make academic learning more organized and interactive. Students can share notes, create or join study groups, participate in discussions, take quizzes and use flashcards.',
      highlights: [
        'Shared study notes repository for peer collaboration',
        'Dedicated study groups and topic-focused discussions',
        'Interactive quizzes and flashcard review workflows',
      ],
      technologies: 'HTML5 · CSS3 · JavaScript · Bootstrap · PHP · MySQL',
      hasSimulator: false,
    },
    edutrack: {
      kicker: 'Project 02 · Web Platform · Academic Systems',
      title: 'EduTrack – Tuition & Academic Management Platform',
      image: './assets/images/project_edutrack_1796386708092.jpg',
      alt: 'EduTrack academic dashboard displaying student roster, assignment schedule, and tuition tracking modules',
      description:
        'EduTrack is an academic management platform designed to support tuition management and student learning activities. It focuses on organizing academic tasks and assignment-based learning.',
      highlights: [
        'Centralized student profiles and tuition record organization',
        'Structured assignment scheduling and learning task tracking',
        'Relational MySQL database backing academic workflows',
      ],
      technologies: 'HTML · CSS · JavaScript · PHP · MySQL',
      hasSimulator: false,
    },
    'arduino-robot': {
      kicker: 'Project 03 · Robotics · Embedded Systems',
      title: 'Arduino Human Following Robot',
      image: './assets/images/project_arduino_robot_1796386709792.jpg',
      alt: 'Custom-built Arduino human-following robot rover featuring ultrasonic distance sensors, microcontroller board, wiring, and four wheels',
      description:
        'An Arduino-based robotics project designed to demonstrate automated human-following functionality. The robot uses sensors and motor control to detect and follow a person.',
      highlights: [
        'Real-time proximity sensing to detect and track human movement',
        'Microcontroller motor driver logic written in Embedded C',
        'Hardware integration of sensors, chassis, and wheel actuation',
      ],
      technologies: 'Arduino · Embedded C · Sensors · Electronics',
      hasSimulator: false,
    },
  };

  function initImageFallbacks() {
    document.querySelectorAll('.project-thumb').forEach(function (img) {
      function showFallback() {
        img.style.display = 'none';
        var fallback = img.parentElement && img.parentElement.querySelector('.project-img-fallback');
        if (fallback) fallback.hidden = false;
      }
      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      } else {
        img.addEventListener('error', showFallback);
      }
    });
  }

  function initHeaderAndNavigation() {
    var header = document.getElementById('site-header');
    var mobileBtn = document.getElementById('mobile-menu-btn');
    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    var desktopLinks = document.querySelectorAll('.desktop-nav .nav-link');
    var mobileLinks = document.querySelectorAll('.mobile-nav .mobile-nav-link');

    function updateScrollHeader() {
      if (!header) return;
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    updateScrollHeader();
    window.addEventListener('scroll', updateScrollHeader, { passive: true });

    function setActiveSection(sectionId) {
      desktopLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
      });
      mobileLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
      });
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', function () {
        var expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!expanded));
        mobileBtn.setAttribute(
          'aria-label',
          expanded ? 'Open navigation menu' : 'Close navigation menu'
        );
        mobileDrawer.hidden = expanded;
      });

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileBtn.setAttribute('aria-expanded', 'false');
          mobileBtn.setAttribute('aria-label', 'Open navigation menu');
          mobileDrawer.hidden = true;
        });
      });
    }

    var sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
    var sectionEls = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sectionEls.length > 0) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          var visible = entries
            .filter(function (entry) {
              return entry.isIntersecting;
            })
            .sort(function (a, b) {
              return b.intersectionRatio - a.intersectionRatio;
            });

          if (visible.length > 0) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      sectionEls.forEach(function (el) {
        navObserver.observe(el);
      });
    }
  }

  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  function initDownloadCV() {
    var btn = document.getElementById('download-cv-btn');
    var notice = document.getElementById('cv-notice');
    if (!btn || !notice) return;

    btn.addEventListener('click', function () {
      if (CV_FILE_URL) {
        var link = document.createElement('a');
        link.href = CV_FILE_URL;
        link.download = 'Azwa_Siddika_Chowdhury_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
      notice.hidden = !notice.hidden;
    });
  }

  function initWarehouseSimulator() {
    var gridEl = document.getElementById('sim-grid');
    var statsEl = document.getElementById('sim-stats');
    var tabsEl = document.getElementById('sim-algo-tabs');
    var replayBtn = document.getElementById('sim-replay-btn');
    if (!gridEl || !statsEl || !tabsEl || !replayBtn) return null;

    var ROWS = 7;
    var COLS = 11;
    var START = { r: 5, c: 1 };
    var GOAL = { r: 1, c: 9 };
    var OBSTACLES = {
      '1,3': true, '2,3': true, '3,3': true, '5,3': true,
      '1,5': true, '2,5': true, '4,5': true, '5,5': true,
      '2,7': true, '3,7': true, '4,7': true, '0,7': true,
    };
    var DIRS = [
      { r: -1, c: 0 },
      { r: 0, c: 1 },
      { r: 1, c: 0 },
      { r: 0, c: -1 },
    ];

    var currentAlgo = 'A*';
    var timerId = null;

    function keyOf(r, c) {
      return r + ',' + c;
    }

    function heuristic(r, c) {
      return Math.abs(r - GOAL.r) + Math.abs(c - GOAL.c);
    }

    function computeSearch(algo) {
      var startKey = keyOf(START.r, START.c);
      var goalKey = keyOf(GOAL.r, GOAL.c);
      var visitedOrder = [];
      var visited = {};
      var parent = {};
      var gScore = {};
      gScore[startKey] = 0;

      var frontier = [
        { r: START.r, c: START.c, cost: 0, priority: heuristic(START.r, START.c) },
      ];

      while (frontier.length > 0) {
        var current;
        if (algo === 'DFS') {
          current = frontier.pop();
        } else if (algo === 'BFS') {
          current = frontier.shift();
        } else {
          frontier.sort(function (a, b) {
            return a.priority - b.priority;
          });
          current = frontier.shift();
        }

        var currKey = keyOf(current.r, current.c);
        if (visited[currKey]) continue;
        visited[currKey] = true;
        visitedOrder.push(currKey);

        if (currKey === goalKey) break;

        var neighbors = algo === 'DFS' ? DIRS.slice().reverse() : DIRS;
        for (var i = 0; i < neighbors.length; i++) {
          var nr = current.r + neighbors[i].r;
          var nc = current.c + neighbors[i].c;
          var nKey = keyOf(nr, nc);
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
          if (OBSTACLES[nKey] || visited[nKey]) continue;

          var stepCost = nr === 3 ? 2 : 1;
          var newCost = current.cost + stepCost;
          if (gScore[nKey] === undefined || newCost < gScore[nKey]) {
            gScore[nKey] = newCost;
            parent[nKey] = currKey;

            var priority = newCost;
            if (algo === 'Greedy') priority = heuristic(nr, nc);
            if (algo === 'A*') priority = newCost + heuristic(nr, nc);

            frontier.push({ r: nr, c: nc, cost: newCost, priority: priority });
          }
        }
      }

      var path = [];
      var trace = goalKey;
      if (parent[goalKey] !== undefined || startKey === goalKey) {
        while (trace !== undefined) {
          path.unshift(trace);
          trace = parent[trace];
        }
      }

      return { visitedOrder: visitedOrder, path: path };
    }

    function renderStep(visitedSet, pathSet, visitedCount, pathLength) {
      gridEl.innerHTML = '';
      var startKey = keyOf(START.r, START.c);
      var goalKey = keyOf(GOAL.r, GOAL.c);

      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var k = keyOf(r, c);
          var cell = document.createElement('div');
          cell.className = 'sim-cell';

          if (OBSTACLES[k]) {
            cell.classList.add('is-obstacle');
          } else if (k === startKey) {
            cell.classList.add('is-start');
            cell.textContent = 'R';
          } else if (k === goalKey) {
            cell.classList.add('is-goal');
            cell.textContent = 'D';
          } else if (pathSet[k]) {
            cell.classList.add('is-path');
          } else if (visitedSet[k]) {
            cell.classList.add('is-visited');
          }
          gridEl.appendChild(cell);
        }
      }

      statsEl.textContent =
        'Visited ' + visitedCount + ' cells · Path ' + pathLength + ' steps';
    }

    function runSimulation(algo) {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }

      currentAlgo = algo;
      tabsEl.querySelectorAll('.sim-tab').forEach(function (tab) {
        tab.classList.toggle('is-active', tab.getAttribute('data-algo') === algo);
      });

      var result = computeSearch(algo);
      var stepIndex = 0;
      var totalSteps = result.visitedOrder.length + result.path.length;

      function tick() {
        var visitedCount = Math.min(stepIndex, result.visitedOrder.length);
        var visitedSet = {};
        for (var i = 0; i < visitedCount; i++) {
          visitedSet[result.visitedOrder[i]] = true;
        }

        var pathCount = Math.max(0, stepIndex - result.visitedOrder.length);
        var pathSet = {};
        for (var j = 0; j < pathCount; j++) {
          pathSet[result.path[j]] = true;
        }

        renderStep(
          visitedSet,
          pathSet,
          visitedCount,
          pathCount > 0 ? pathCount - 1 : 0
        );

        if (stepIndex < totalSteps) {
          stepIndex += 1;
          timerId = window.setTimeout(tick, 45);
        } else {
          timerId = null;
        }
      }

      tick();
    }

    tabsEl.querySelectorAll('.sim-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var algo = tab.getAttribute('data-algo') || 'A*';
        runSimulation(algo);
      });
    });

    replayBtn.addEventListener('click', function () {
      runSimulation(currentAlgo);
    });

    return {
      start: function () {
        runSimulation(currentAlgo);
      },
      stop: function () {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
      },
    };
  }

  function initProjectModal() {
    var modal = document.getElementById('project-modal');
    var dialog = document.getElementById('modal-dialog');
    var closeBtn = document.getElementById('modal-close-btn');
    var kickerEl = document.getElementById('modal-project-kicker');
    var titleEl = document.getElementById('modal-project-title');
    var imgEl = document.getElementById('modal-project-image');
    var imgFallback = document.getElementById('modal-img-fallback');
    var descEl = document.getElementById('modal-project-description');
    var highlightsWrap = document.getElementById('modal-highlights-wrap');
    var highlightsList = document.getElementById('modal-highlights-list');
    var techEl = document.getElementById('modal-project-tech');
    var emailLink = document.getElementById('modal-email-link');
    var simBox = document.getElementById('warehouse-simulator');
    var simulator = initWarehouseSimulator();

    if (!modal || !dialog || !closeBtn) return;

    if (imgEl && imgFallback) {
      imgEl.addEventListener('error', function () {
        imgEl.style.display = 'none';
        imgFallback.hidden = false;
      });
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (simulator) simulator.stop();
    }

    function openModal(projectId) {
      var data = PROJECTS_DATA[projectId];
      if (!data) return;

      kickerEl.textContent = data.kicker;
      titleEl.textContent = data.title;
      if (imgEl) {
        imgEl.style.display = 'block';
        if (imgFallback) imgFallback.hidden = true;
        imgEl.src = data.image;
        imgEl.alt = data.alt;
      }
      descEl.textContent = data.description;
      techEl.textContent = data.technologies;
      emailLink.href =
        'mailto:' +
        EMAIL +
        '?subject=' +
        encodeURIComponent('Inquiry about ' + data.title);

      highlightsList.innerHTML = '';
      if (data.highlights && data.highlights.length > 0 && !data.hasSimulator) {
        data.highlights.forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          highlightsList.appendChild(li);
        });
        highlightsWrap.hidden = false;
      } else {
        highlightsWrap.hidden = true;
      }

      if (data.hasSimulator && simBox && simulator) {
        simBox.hidden = false;
        simulator.start();
      } else if (simBox) {
        simBox.hidden = true;
        if (simulator) simulator.stop();
      }

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    document.querySelectorAll('.open-project-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-project-id');
        if (id) openModal(id);
      });
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var subjectInput = document.getElementById('contact-subject');
    var messageInput = document.getElementById('contact-message');

    var nameError = document.getElementById('error-name');
    var emailError = document.getElementById('error-email');
    var subjectError = document.getElementById('error-subject');
    var messageError = document.getElementById('error-message');

    var statusBanner = document.getElementById('form-status-banner');
    var copyBtn = document.getElementById('copy-message-btn');

    function setError(input, errorEl, message) {
      if (!input || !errorEl) return;
      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
        errorEl.hidden = false;
      } else {
        input.classList.remove('is-invalid');
        input.setAttribute('aria-invalid', 'false');
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
    }

    [
      [nameInput, nameError],
      [emailInput, emailError],
      [subjectInput, subjectError],
      [messageInput, messageError],
    ].forEach(function (pair) {
      if (!pair[0]) return;
      pair[0].addEventListener('input', function () {
        setError(pair[0], pair[1], '');
        if (statusBanner) statusBanner.hidden = true;
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var fullName = nameInput.value.trim();
      var email = emailInput.value.trim();
      var subject = subjectInput.value.trim();
      var message = messageInput.value.trim();
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      var hasError = false;

      if (fullName.length < 2) {
        setError(nameInput, nameError, 'Please enter your full name (at least 2 characters).');
        hasError = true;
      } else {
        setError(nameInput, nameError, '');
      }

      if (!emailRegex.test(email)) {
        setError(emailInput, emailError, 'Please enter a valid email address.');
        hasError = true;
      } else {
        setError(emailInput, emailError, '');
      }

      if (subject.length < 3) {
        setError(subjectInput, subjectError, 'Please enter a brief subject.');
        hasError = true;
      } else {
        setError(subjectInput, subjectError, '');
      }

      if (message.length < 10) {
        setError(messageInput, messageError, 'Please write a message of at least 10 characters.');
        hasError = true;
      } else {
        setError(messageInput, messageError, '');
      }

      if (hasError) {
        if (statusBanner) statusBanner.hidden = true;
        return;
      }

      var bodyText = 'Name: ' + fullName + '\nEmail: ' + email + '\n\n' + message;
      var mailtoHref =
        'mailto:' +
        EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyText);

      if (statusBanner) statusBanner.hidden = false;
      window.location.href = mailtoHref;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var formatted =
          'To: ' +
          EMAIL +
          '\nSubject: ' +
          subjectInput.value.trim() +
          '\nFrom: ' +
          nameInput.value.trim() +
          ' (' +
          emailInput.value.trim() +
          ')\n\n' +
          messageInput.value.trim();

        function markCopied() {
          copyBtn.textContent = 'Copied';
          window.setTimeout(function () {
            copyBtn.textContent = 'Copy Message';
          }, 2500);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(formatted).then(markCopied).catch(function () {});
        } else {
          var temp = document.createElement('textarea');
          temp.value = formatted;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          try {
            document.execCommand('copy');
            markCopied();
          } catch (err) {}
          document.body.removeChild(temp);
        }
      });
    }
  }

  function initBackToTop() {
    var btn = document.getElementById('back-to-top-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function bootstrap() {
    initImageFallbacks();
    initHeaderAndNavigation();
    initScrollReveal();
    initDownloadCV();
    initProjectModal();
    initContactForm();
    initBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
