/*=========================  1) navbar==========================*/

window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.paduka-navbar')
  if (window.scrollY > 50) {
    navbar.classList.add('shrink')
  } else {
    navbar.classList.remove('shrink')
  }
})

new bootstrap.ScrollSpy(document.body, {
  target: '#padukaNav',
  offset: 80
})

// ========================tobar===========================
document.addEventListener('DOMContentLoaded', function () {
  const topBar = document.getElementById('topBar')

  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      topBar.classList.add('show')
    } else {
      topBar.classList.remove('show')
    }
  })

  topBar.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  })
})

// =================================hero contact+servicess============================

document.addEventListener('DOMContentLoaded', function () {
  const h1 = document.querySelector('.gi-left h1')
  const small = document.querySelector('.gi-small')
  const para = document.querySelector('.gi-right p')
  const buttons = document.querySelector('.gi-buttons')

  if (h1) h1.classList.add('animate-top')

  setTimeout(() => {
    if (small) small.classList.add('animate-top')
  }, 200)

  setTimeout(() => {
    if (para) para.classList.add('animate-bottom')
  }, 400)

  setTimeout(() => {
    if (buttons) buttons.classList.add('animate-bottom')
  }, 600)
})
// ==================================================index graph=============================

const ctx = document.getElementById('chart').getContext('2d')

new Chart(ctx, {
  data: {
    labels: ['A', 'B', 'C', 'D', 'E'],
    datasets: [
      {
        type: 'bar',
        data: [20, 35, 55, 75, 95],
        backgroundColor: [
          '#334155',
          '#475569',
          '#fb923c',
          '#f97316',
          '#ea580c'
        ],
        borderRadius: 10,
        barPercentage: 0.5
      },
      {
        type: 'line',
        data: [20, 35, 55, 75, 95],
        borderColor: '#f97316',
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  }
})
