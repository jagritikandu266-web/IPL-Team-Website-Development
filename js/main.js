/* CSK IPL Website — Interactive Features */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScheduleTabs();
  initPoll();
  initForum();
  initPlayerModal();
  initScrollSpy();
});

/* Mobile Navigation */
function initMobileNav() {
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  toggle?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    toggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.textContent = "☰";
    });
  });
}

/* Schedule Tabs */
function initScheduleTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const upcoming = document.getElementById("upcoming-matches");
  const recent = document.getElementById("recent-matches");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const target = tab.dataset.tab;
      if (target === "upcoming") {
        upcoming.style.display = "flex";
        recent.style.display = "none";
      } else {
        upcoming.style.display = "none";
        recent.style.display = "flex";
      }
    });
  });
}

/* Fan Poll */
const POLL_KEY = "csk_poll_votes";

function initPoll() {
  const options = document.querySelectorAll(".poll-option");
  const resultsEl = document.getElementById("poll-results");
  const voted = localStorage.getItem(POLL_KEY + "_voted");

  let votes = JSON.parse(localStorage.getItem(POLL_KEY) || '{"dhoni":0,"jadeja":0,"ruturaj":0,"conway":0}');

  if (voted) {
    showPollResults(votes);
    options.forEach((o) => (o.disabled = true));
    return;
  }

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const choice = option.dataset.vote;
      votes[choice] = (votes[choice] || 0) + 1;
      localStorage.setItem(POLL_KEY, JSON.stringify(votes));
      localStorage.setItem(POLL_KEY + "_voted", choice);

      options.forEach((o) => {
        o.classList.remove("selected");
        o.disabled = true;
      });
      option.classList.add("selected");
      showPollResults(votes);
    });
  });

  function showPollResults(votes) {
    const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;
    const labels = { dhoni: "MS Dhoni", jadeja: "Ravindra Jadeja", ruturaj: "Ruturaj Gaikwad", conway: "Devon Conway" };

    resultsEl.innerHTML = Object.entries(votes)
      .map(([key, count]) => {
        const pct = Math.round((count / total) * 100);
        return `
          <div class="poll-bar-wrap">
            <div class="poll-bar-label">
              <span>${labels[key]}</span>
              <span>${pct}% (${count} votes)</span>
            </div>
            <div class="poll-bar">
              <div class="poll-bar-fill" style="width: ${pct}%"></div>
            </div>
          </div>`;
      })
      .join("");

    resultsEl.style.display = "block";
  }
}

/* Fan Forum */
const FORUM_KEY = "csk_forum_messages";

function initForum() {
  const form = document.getElementById("forum-form");
  const input = document.getElementById("forum-input");
  const nameInput = document.getElementById("forum-name");
  const messagesEl = document.getElementById("forum-messages");

  let messages = JSON.parse(localStorage.getItem(FORUM_KEY) || "[]");

  if (messages.length === 0) {
    messages = [
      { author: "WhistlePodu_Fan", text: "CSK forever! Yellow army rise up! 🦁", time: "2 hours ago" },
      { author: "ThalaFan07", text: "Dhoni's captaincy is unmatched. Whistle Podu!", time: "5 hours ago" },
    ];
  }

  renderMessages();

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    const author = nameInput.value.trim() || "Anonymous Fan";

    if (!text) return;

    messages.unshift({
      author,
      text,
      time: "Just now",
    });

    if (messages.length > 50) messages = messages.slice(0, 50);
    localStorage.setItem(FORUM_KEY, JSON.stringify(messages));

    input.value = "";
    renderMessages();
  });

  function renderMessages() {
    messagesEl.innerHTML = messages
      .map(
        (m) => `
        <div class="forum-msg">
          <div class="author">${escapeHtml(m.author)}</div>
          <div class="text">${escapeHtml(m.text)}</div>
          <div class="time">${escapeHtml(m.time)}</div>
        </div>`
      )
      .join("");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* Player Modal */
const players = {
  dhoni: {
    name: "MS Dhoni",
    role: "Wicket-Keeper · Captain",
    bio: "The legendary Thala has led CSK to 5 IPL titles. Known for his calm demeanor, finishing prowess, and lightning-fast stumpings. A true icon of Indian cricket.",
    stats: "Runs: 5,082 | SR: 135.9 | Stumpings: 42",
  },
  jadeja: {
    name: "Ravindra Jadeja",
    role: "All-Rounder",
    bio: "Sir Jadeja is CSK's MVP — a world-class fielder, economical bowler, and dependable batsman. His all-round brilliance makes him indispensable to the team.",
    stats: "Runs: 2,700+ | Wickets: 160+ | Catches: 90+",
  },
  ruturaj: {
    name: "Ruturaj Gaikwad",
    role: "Batsman · Vice Captain",
    bio: "The elegant opener has been CSK's batting mainstay. Known for his classy stroke play and ability to anchor innings at the top of the order.",
    stats: "Runs: 1,800+ | Average: 38+ | 100s: 2",
  },
  conway: {
    name: "Devon Conway",
    role: "Batsman · Wicket-Keeper",
    bio: "The New Zealand star brings stability and aggression at the top. His consistency and adaptability to Indian conditions have made him a fan favorite.",
    stats: "Runs: 1,200+ | Average: 45+ | 50s: 10+",
  },
  pathirana: {
    name: "Matheesha Pathirana",
    role: "Bowler",
    bio: "The slingy fast bowler from Sri Lanka has become CSK's death-over specialist. His unique action and yorkers remind fans of Lasith Malinga.",
    stats: "Wickets: 40+ | Economy: 8.2 | Best: 4/28",
  },
  dube: {
    name: "Shivam Dube",
    role: "All-Rounder",
    bio: "A powerful striker of the ball, Dube provides CSK with explosive middle-order batting and handy medium pace bowling options.",
    stats: "Runs: 900+ | SR: 145+ | Wickets: 5+",
  },
};

function initPlayerModal() {
  const modal = document.getElementById("player-modal");
  const cards = document.querySelectorAll(".player-card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.player;
      const player = players[id];
      if (!player) return;

      document.getElementById("modal-name").textContent = player.name;
      document.getElementById("modal-role").textContent = player.role;
      document.getElementById("modal-bio").textContent = player.bio;
      document.getElementById("modal-stats").textContent = player.stats;
      modal.classList.add("active");
    });
  });

  document.querySelector(".modal-close")?.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
}

/* Scroll Spy for Nav */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}
