document.addEventListener('DOMContentLoaded', () => {
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(window.toastTimeout);
        window.toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // 1. Smooth Scroll Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a, .footer-links a');
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            }
        });
    });

    // 2. AI Scanner Modal Logic
    const modal = document.getElementById('scannerModal');
    const closeModal = document.querySelector('.close-modal');
    const scanResult = document.getElementById('scanResult');

    document.querySelectorAll('button').forEach((btn) => {
        const text = btn.innerText.toLowerCase();
        if (text.includes('scan') && !text.includes('start playing')) {
            btn.addEventListener('click', () => {
                if (modal) {
                    modal.style.display = 'flex';
                    if (scanResult) scanResult.style.display = 'none';

                    setTimeout(() => {
                        if (scanResult) scanResult.style.display = 'block';
                    }, 1800);
                }
            });
        }
    });

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // 3. Redeem Toast Notification (Store only)
    const redeemBtns = document.querySelectorAll('.reward-footer .btn, .reward-card button');
    redeemBtns.forEach((btn) => {
        if (btn.classList.contains('task-complete-btn')) return;
        btn.addEventListener('click', () => {
            showToast('Success! Perk redeemed successfully 🎁');
        });
    });

    // 4. Scroll Reveal Animations
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealOptions);

    const elementsToReveal = document.querySelectorAll(
        '.section-header, .leaderboard-card, .reward-card, .step-card, .hero-content, .hero-image'
    );
    elementsToReveal.forEach((el) => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // 5. Faculty Leaderboard Drill-down
    const fModal = document.getElementById('facultyModal');
    const closeFBtn = document.querySelector('.close-faculty-btn');
    const fTitle = document.getElementById('modalFacultyName');
    const fTotal = document.getElementById('modalFacultyTotal');
    const sListBody = document.getElementById('studentsListBody');

    const facultiesStudents = {
        'Faculty of Health Sciences': {
            total: '24,500 Points',
            list: [
                { name: 'Ahmed Mohamed', points: 6200 },
                { name: 'Sarah Mahmoud', points: 5400 },
                { name: 'Youssef Ali', points: 4800 },
                { name: 'Menna Khaled', points: 4300 },
                { name: 'Omar Hassan', points: 3800 },
            ],
        },
        'Faculty of Industrial Tech': {
            total: '19,200 Points',
            list: [
                { name: 'Ibrahim Adel', points: 5100 },
                { name: 'Fatma Mostafa', points: 4500 },
                { name: 'Mahmoud Said', points: 3900 },
                { name: 'Habiba Tarek', points: 3300 },
                { name: 'Karim Nabil', points: 2400 },
            ],
        },
        'Faculty of Energy Tech': {
            total: '15,800 Points',
            list: [
                { name: 'Mostafa Gamal', points: 4400 },
                { name: 'Nourhan Essam', points: 3700 },
                { name: 'Ziad Tamer', points: 3100 },
                { name: 'Reem Sameh', points: 2600 },
                { name: 'Ali Reda', points: 2000 },
            ],
        },
    };

    document.querySelectorAll('.leaderboard-card').forEach((card) => {
        card.addEventListener('click', () => {
            const titleEl = card.querySelector('h3');
            if (!titleEl) return;

            const name = titleEl.innerText.trim();
            const facultyInfo = facultiesStudents[name];

            if (facultyInfo && fModal) {
                fTitle.innerText = name;
                fTotal.innerText = facultyInfo.total;
                sListBody.innerHTML = '';

                facultyInfo.list.forEach((student, idx) => {
                    let rank = `#${idx + 1}`;
                    if (idx === 0) rank = '🥇 #1';
                    if (idx === 1) rank = '🥈 #2';
                    if (idx === 2) rank = '🥉 #3';

                    sListBody.innerHTML += `
                        <tr>
                            <td><strong>${rank}</strong></td>
                            <td>${student.name}</td>
                            <td><span class="pts-cell">${student.points.toLocaleString()} pts</span></td>
                        </tr>
                    `;
                });

                fModal.style.display = 'flex';
            }
        });
    });

    if (closeFBtn && fModal) {
        closeFBtn.addEventListener('click', () => {
            fModal.style.display = 'none';
        });
    }

    // 6. Start Playing Tasks Modal
    const tasksModal = document.getElementById('tasksModal');
    const closeTasksBtn = document.querySelector('.close-tasks-btn');

    document.querySelectorAll('button, a').forEach((el) => {
        const btnText = el.innerText.toLowerCase();
        if (btnText.includes('start playing')) {
            el.addEventListener('click', (e) => {
                if (el.tagName === 'A') e.preventDefault();
                if (tasksModal) {
                    tasksModal.style.display = 'flex';
                }
            });
        }
    });

    if (closeTasksBtn && tasksModal) {
        closeTasksBtn.addEventListener('click', () => {
            tasksModal.style.display = 'none';
        });
    }

    document.querySelectorAll('.task-complete-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const taskItem = btn.closest('.task-strip-item');
            let pts = taskItem ? taskItem.getAttribute('data-points') : '';

            if (!pts && taskItem) {
                const ptsTextEl = taskItem.querySelector('.task-pts');
                if (ptsTextEl) {
                    const match = ptsTextEl.innerText.match(/\d+/);
                    pts = match ? match[0] : '50';
                }
            }
            if (!pts) pts = '50';

            if (!btn.classList.contains('done')) {
                btn.classList.add('done');
                btn.innerText = 'Completed ✓';
                if (taskItem) taskItem.classList.add('completed');
                showToast(`Mission completed! +${pts} pts earned 🎉`);
            }
        });
    });

    // 7. Log In UI Modal
    const loginModal = document.getElementById('loginModal');
    const closeLoginBtn = document.querySelector('.close-login-btn');
    const loginForm = document.getElementById('loginForm');

    document.querySelectorAll('button, a').forEach((el) => {
        const txt = el.innerText.trim().toLowerCase();
        if (txt === 'log in' || txt === 'login') {
            el.addEventListener('click', (e) => {
                if (el.tagName === 'A') e.preventDefault();
                if (loginModal) {
                    loginModal.style.display = 'flex';
                }
            });
        }
    });

    if (closeLoginBtn && loginModal) {
        closeLoginBtn.addEventListener('click', () => {
            loginModal.style.display = 'none';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (loginModal) loginModal.style.display = 'none';
            loginForm.reset();
            showToast('Signed in successfully ✨');
        });
    }

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) modal.style.display = 'none';
        if (fModal && e.target === fModal) fModal.style.display = 'none';
        if (tasksModal && e.target === tasksModal) tasksModal.style.display = 'none';
        if (loginModal && e.target === loginModal) loginModal.style.display = 'none';
    });
});