const lottoContainer = document.getElementById('lotto-container');
const generateBtn = document.getElementById('generate-btn');

generateBtn.addEventListener('click', () => {
  lottoContainer.innerHTML = '';
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 45) + 1);
  }

  const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

  for (const number of sortedNumbers) {
    const ball = document.createElement('div');
    ball.classList.add('lotto-ball');
    ball.textContent = number;
    lottoContainer.appendChild(ball);
  }
});