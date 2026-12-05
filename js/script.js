// 1. 모바일 햄버거 메뉴
const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// 모바일에서 메뉴 링크 누르면 메뉴 닫기
const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
    });
});

// 2. 스크롤 시 헤더 배경 & 맨 위로 버튼
const navbar = document.querySelector('.navbar');
const topBtn = document.getElementById('top-btn');

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 100);
    topBtn.classList.toggle('show', y > 500);
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 3. 작품 카드 클릭 -> 상세 모달
const modal = document.querySelector('#modal');
const mImg = document.querySelector('#m-img');
const mTitle = document.querySelector('#m-title');
const mTech = document.querySelector('#m-tech');
const mDesc = document.querySelector('#m-desc');
const closeModal = () => modal.classList.remove('show');

document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
        mTitle.textContent = card.dataset.title;
        mTech.textContent = card.dataset.tech;
        mDesc.textContent = card.dataset.desc;

        // data-img가 빈 글자('')가 아니면(= 사진이 있으면)
        if (card.dataset.img !== '') {
            mImg.src = card.dataset.img;
            mImg.classList.remove('hidden');
        } else {
            mImg.src = '';
            mImg.classList.add('hidden');
        }

        modal.classList.add('show');
    });
});

modal.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// 4. 라이브러리 초기화 (AOS, Typed.js)
AOS.init({
    duration: 800,
    once: false
});

new Typed('#typed', {
    strings: ['김지유입니다.', '자유전공 1학년입니다.'],
    typeSpeed: 80,
    backSpeed: 40,
    backDelay: 1200,
    loop: true
});