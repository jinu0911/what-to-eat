const menus = [
    // 한식
    { name: '김치찌개', category: 'korean', emoji: '🍲' },
    { name: '된장찌개', category: 'korean', emoji: '🥘' },
    { name: '비빔밥', category: 'korean', emoji: '🥣' },
    { name: '삼겹살', category: 'korean', emoji: '🥓' },
    { name: '불고기', category: 'korean', emoji: '🥩' },
    { name: '국밥', category: 'korean', emoji: '🍚' },
    { name: '찜닭', category: 'korean', emoji: '🍗' },
    { name: '제육볶음', category: 'korean', emoji: '🍱' },
    
    // 중식
    { name: '짜장면', category: 'chinese', emoji: '🍜' },
    { name: '짬뽕', category: 'chinese', emoji: '🌶️' },
    { name: '볶음밥', category: 'chinese', emoji: '🍛' },
    { name: '탕수육', category: 'chinese', emoji: '🥢' },
    { name: '마라탕', category: 'chinese', emoji: '🍲' },
    { name: '양꼬치', category: 'chinese', emoji: '🍢' },
    
    // 일식
    { name: '초밥', category: 'japanese', emoji: '🍣' },
    { name: '돈까스', category: 'japanese', emoji: '🍱' },
    { name: '라멘', category: 'japanese', emoji: '🍜' },
    { name: '우동', category: 'japanese', emoji: '🥢' },
    { name: '덮밥(텐동/규동)', category: 'japanese', emoji: '🍚' },
    
    // 양식
    { name: '피자', category: 'western', emoji: '🍕' },
    { name: '파스타', category: 'western', emoji: '🍝' },
    { name: '햄버거', category: 'western', emoji: '🍔' },
    { name: '스테이크', category: 'western', emoji: '🥩' },
    { name: '샌드위치', category: 'western', emoji: '🥪' },
    
    // 분식/기타
    { name: '떡볶이', category: 'snack', emoji: '🌶️' },
    { name: '김밥', category: 'snack', emoji: '🍙' },
    { name: '라면', category: 'snack', emoji: '🍜' },
    { name: '치킨', category: 'snack', emoji: '🍗' },
    { name: '족발/보쌈', category: 'snack', emoji: '🍖' },
    { name: '샐러드', category: 'snack', emoji: '🥗' },
    
    // 재미 요소 (전체에서만 나옴)
    { name: '굶기', category: 'all', emoji: '💀' }
];

const categoryBtns = document.querySelectorAll('.category-btn');
const recommendBtn = document.getElementById('recommend-btn');
const resultEmoji = document.getElementById('result-emoji');
const resultName = document.getElementById('result-name');
const resultCard = document.querySelector('.result-card');

let currentCategory = 'all';
let isSpinning = false;

// 카테고리 버튼 클릭 이벤트
categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (isSpinning) return; // 룰렛 돌아가는 중엔 카테고리 변경 불가
        
        // 버튼 활성화 스타일 변경
        categoryBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        // 현재 카테고리 업데이트
        currentCategory = e.target.dataset.category;
    });
});

// 추천 버튼 클릭 이벤트
recommendBtn.addEventListener('click', () => {
    if (isSpinning) return;
    
    isSpinning = true;
    recommendBtn.disabled = true;
    recommendBtn.innerText = '메뉴 고르는 중...👀';
    
    // 카드 흔들리는 애니메이션 효과 시작
    resultCard.classList.add('shake');
    
    // 현재 선택된 카테고리에 맞는 메뉴 리스트 필터링
    let filteredMenus = menus;
    if (currentCategory !== 'all') {
        filteredMenus = menus.filter(menu => menu.category === currentCategory);
    }
    
    // 룰렛 효과
    let spinCount = 0;
    const maxSpin = 20; // 룰렛이 돌아가는 횟수
    const spinInterval = 100; // 룰렛 속도 (ms)
    
    const spinTimer = setInterval(() => {
        // 랜덤 메뉴 표시 (돌아가는 효과)
        const randomIdx = Math.floor(Math.random() * filteredMenus.length);
        resultEmoji.innerText = filteredMenus[randomIdx].emoji;
        resultName.innerText = filteredMenus[randomIdx].name;
        
        spinCount++;
        
        // 룰렛 종료
        if (spinCount >= maxSpin) {
            clearInterval(spinTimer);
            
            // 최종 결과 (마지막으로 한번 더 뽑기)
            const finalIdx = Math.floor(Math.random() * filteredMenus.length);
            const finalMenu = filteredMenus[finalIdx];
            
            resultEmoji.innerText = finalMenu.emoji;
            resultName.innerText = finalMenu.name;
            
            // 상태 초기화
            isSpinning = false;
            recommendBtn.disabled = false;
            recommendBtn.innerText = '다시 추천받기!';
            resultCard.classList.remove('shake');
        }
    }, spinInterval);
});
