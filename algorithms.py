from collections import deque
import heapq

GRID = [
    ["S", ".", ".", "C", "C", ".", "G"],
    [".", "#", ".", "C", "#", ".", "."],
    [".", "#", ".", ".", ".", "#", "."],
    [".", ".", "C", "C", ".", ".", "."],
    [".", "#", "#", ".", "#", "#", "."],
    [".", ".", ".", ".", ".", ".", "."],
]

COST = {"S": 1, "G": 1, ".": 1, "C": 5}


def find_cell(grid, target):
    for r, row in enumerate(grid):
        for c, val in enumerate(row):
            if val == target:
                return (r, c)


def neighbors(grid, pos):
    r, c = pos
    res = []
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != "#":
            res.append((nr, nc))
    return res


def calc_cost(grid, path):
    return sum(COST.get(grid[r][c], 1) for r, c in path) if path else None


def bfs(grid, start, goal):
    q = deque([[start]])
    seen = {start}
    visited = []
    while q:
        path = q.popleft()
        curr = path[-1]
        visited.append(curr)
        if curr == goal:
            return path, visited
        for nxt in neighbors(grid, curr):
            if nxt not in seen:
                seen.add(nxt)
                q.append(path + [nxt])
    return None, visited


def dfs(grid, start, goal):
    stack = [[start]]
    seen = {start}
    visited = []
    while stack:
        path = stack.pop()
        curr = path[-1]
        visited.append(curr)
        if curr == goal:
            return path, visited
        for nxt in reversed(neighbors(grid, curr)):
            if nxt not in seen:
                seen.add(nxt)
                stack.append(path + [nxt])
    return None, visited


def ids(grid, start, goal):
    total_visited = []
    max_depth = len(grid) * len(grid[0])

    def dls(curr, path, depth, limit, path_set):
        total_visited.append(curr)
        if curr == goal:
            return path
        if depth >= limit:
            return None
        for nxt in neighbors(grid, curr):
            if nxt not in path_set:
                path_set.add(nxt)
                res = dls(nxt, path + [nxt], depth + 1, limit, path_set)
                path_set.remove(nxt)
                if res:
                    return res
        return None

    for limit in range(max_depth + 1):
        res = dls(start, [start], 0, limit, {start})
        if res:
            return res, total_visited
    return None, total_visited


def greedy(grid, start, goal):
    h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
    pq = [(h(start), start, [start])]
    seen = {start}
    visited = []
    while pq:
        _, curr, path = heapq.heappop(pq)
        visited.append(curr)
        if curr == goal:
            return path, visited
        for nxt in neighbors(grid, curr):
            if nxt not in seen:
                seen.add(nxt)
                heapq.heappush(pq, (h(nxt), nxt, path + [nxt]))
    return None, visited


def astar(grid, start, goal):
    h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
    pq = [(h(start), 0, start, [start])]
    best = {start: 0}
    visited = []
    while pq:
        _, g, curr, path = heapq.heappop(pq)
        visited.append(curr)
        if curr == goal:
            return path, visited
        for nxt in neighbors(grid, curr):
            ng = g + COST.get(grid[nxt[0]][nxt[1]], 1)
            if nxt not in best or ng < best[nxt]:
                best[nxt] = ng
                heapq.heappush(pq, (ng + h(nxt), ng, nxt, path + [nxt]))
    return None, visited


ALGOS = [("BFS", bfs), ("DFS", dfs), ("IDS", ids), ("Greedy", greedy), ("A*", astar)]
