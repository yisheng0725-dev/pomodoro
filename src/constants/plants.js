// 植物的種類，leaf 是葉子的形狀，從 (0, 0) 往右長
const ROUND = 'M0 0 C8 -22 38 -22 46 0 C38 22 8 22 0 0'
const LONG = 'M0 0 C14 -12 42 -10 60 0 C42 10 14 12 0 0'
const HEART = 'M0 0 C-4 -24 26 -24 46 0 C26 24 -4 24 0 0'

export const PLANTS = [
  { name: '小雛菊', leaf: LONG, color: '#7f9a62', stem: '#5d7548', flower: '#fffdf2', petals: 10 },
  { name: '虞美人', leaf: ROUND, color: '#8ba372', stem: '#667b4e', flower: '#cf6146', petals: 4 },
  { name: '藍星花', leaf: HEART, color: '#6d9180', stem: '#4d6f60', flower: '#7f9cc4', petals: 5 },
  { name: '山茶花', leaf: ROUND, color: '#5f8059', stem: '#4a6346', flower: '#dc9aa0', petals: 8 },
  { name: '黃波斯菊', leaf: LONG, color: '#94a45c', stem: '#707c41', flower: '#e9a83f', petals: 7 },
]
