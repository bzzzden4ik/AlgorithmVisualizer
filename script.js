let m = []
for (let i = 0; i < 20; i++) {
    let s = []
    for (let j = 0; j < 20; j++){
        s.push(0)
    }
    m.push(s)
}
let click_counter = 0
let start_point = -1
let end_point = -2

const cells = document.querySelectorAll('.board__cell')
cells.forEach((cell, id) => cell.addEventListener('click', () => {
    if (click_counter == 0) {
        click_counter ++
        start_point = id
        cell.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000"><path d="M200-80v-760h640l-87.33 196L840-448H266.67v368H200Zm66.67-434.67h470.66l-58-129.33 58-129.33H266.67v258.66Zm0 0v-258.66 258.66Z"/></svg>'
    } else if (click_counter == 1 && id != start_point) {
        click_counter ++
        end_point = id
        cell.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000"><path d="M852-221.33 741.33-332 788-378.67 898.67-268 852-221.33Zm-144-480L661.33-748 772-858.67 818.67-812 708-701.33Zm-456 0L141.33-812 188-858.67 298.67-748 252-701.33Zm-144 480L61.33-268 172-378.67 218.67-332 108-221.33ZM333.33-259 480-347l146.67 89-39-166.67 129-112-170-15L480-709l-66.67 156.33-170 15 129 112.34-39 166.33ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-363.67Z"/></svg>'
    } 
    else if (click_counter >= 2) {
        cell.style = 'background-color: #000'
        const coords = idxToRC(id)
        m[coords.r][coords.c] = 1
    }
    console.log(start_point, end_point)
}))

const idxToRC = (idx) => ({ r: Math.floor(idx / 20), c: idx % 20 });
const rcToIdx = (r, c) => r * 20 + c;

function bfs(grid, startIdx, endIdx) {
  if (startIdx === endIdx) return [startIdx];

  const { r: sr, c: sc } = idxToRC(startIdx);
  const { r: er, c: ec } = idxToRC(endIdx);

  if (
    sr < 0 || sr >= 20 || sc < 0 || sc >= 20 ||
    er < 0 || er >= 20 || ec < 0 || ec >= 20
  ) return null;
  if (grid[sr][sc] === 1 || grid[er][ec] === 1) return null;

  const visited = new Array(400).fill(false);
  const parent = new Array(400).fill(-1);

  const queue = [];
  let head = 0;

  queue.push(startIdx);
  visited[startIdx] = true;

  const dirs = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 }
  ];

  while (head < queue.length) {
    const cur = queue[head++];
    const { r, c } = idxToRC(cur);

    for (const { dr, dc } of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= 20 || nc < 0 || nc >= 20) continue;

      if (grid[nr][nc] === 1) continue;

      const nIdx = rcToIdx(nr, nc);
      if (visited[nIdx]) continue;

      visited[nIdx] = true;
      parent[nIdx] = cur;
      if (nIdx === endIdx) {
        const path = [];
        let curBack = endIdx;
        while (curBack !== -1) {
          path.push(curBack);
          if (curBack === startIdx) break;
          curBack = parent[curBack];
        }
        path.reverse();
        return path;
      }

      queue.push(nIdx);
    }
  }
  return null;
}

document.querySelector('.starting').addEventListener('click', () => {
    const result = bfs(m, start_point, end_point)
    if (result) result.forEach(el => cells[el].style='background-color: red')
    else console.log('no path')
})
document.querySelector('.refresh').addEventListener('click', () => document.location.pathname='/')