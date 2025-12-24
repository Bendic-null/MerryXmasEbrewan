import sys
import time
import random
import os

def clear():
    os.system("cls" if os.name == "nt" else "clear")

def christmas_tree_animated(height=10, frames=80, fps=12):
    RESET = "\033[0m"
    GREEN = "\033[92m"
    YELLOW = "\033[93m"
    RED = "\033[91m"
    BLUE = "\033[94m"
    CYAN = "\033[96m"
    MAGENTA = "\033[95m"
    BROWN = "\033[33m"
    WHITE = "\033[97m"
    BOLD = "\033[1m"

    colors = [RED, YELLOW, BLUE, CYAN, MAGENTA, WHITE]
    ornaments = ["o", "●", "◍", "✦", "✧"]
    star = "★"
    msg = "Merry Christmas guys"

    width = 2 * height - 1
    trunk_w = max(1, height // 3)
    if trunk_w % 2 == 0:
        trunk_w += 1
    trunk_h = max(2, height // 3)

    # Precompute leaf positions (row, col in the centered string)
    leaf_positions = []
    for r in range(height):
        leaves = 2 * r + 1
        pad = (width - leaves) // 2
        for c in range(leaves):
            leaf_positions.append((r, pad + c))

    # Ornaments appear only on some leaf positions
    ornament_positions = [pos for pos in leaf_positions if random.random() < 0.18]

    def build_frame(t):
        # Blinking star
        star_color = YELLOW if (t % 2 == 0) else WHITE
        star_padding = " " * (width // 2)
        lines = [star_padding + BOLD + star_color + star + RESET]

        # Build tree rows as mutable lists of chars
        rows = []
        for r in range(height):
            leaves = 2 * r + 1
            row = list(" " * width)
            start = (width - leaves) // 2
            for c in range(leaves):
                row[start + c] = "*"
            rows.append(row)

        # Twinkle ornaments by changing their color / symbol slightly each frame
        for (r, c) in ornament_positions:
            if (t + r + c) % 3 == 0:
                sym = random.choice(ornaments)
                col = random.choice(colors)
                # Store as a placeholder; we’ll colorize at print-time
                rows[r][c] = (col, sym)

        # Colorize and append leaf rows
        for r in range(height):
            out = []
            for cell in rows[r]:
                if isinstance(cell, tuple):
                    col, sym = cell
                    out.append(col + sym + RESET)
                else:
                    out.append(GREEN + cell + RESET if cell == "*" else " ")
            lines.append("".join(out))

        # Trunk (slight blink)
        trunk_color = BROWN if (t % 2 == 0) else YELLOW
        trunk_padding = " " * ((width - trunk_w) // 2)
        trunk_line = trunk_padding + trunk_color + ("|" * trunk_w) + RESET
        for _ in range(trunk_h):
            lines.append(trunk_line)

        # Animated message (color cycling + gentle wave)
        wave = " " * (abs((t % 10) - 5))  # small left-right motion
        msg_color = colors[t % len(colors)]
        lines.append("")
        lines.append((wave + BOLD + msg_color + msg + RESET).center(width + 10))

        return "\n".join(lines)

    delay = 1 / max(1, fps)

    try:
        t = 0
        while True:
            clear()
            print(build_frame(t))
            time.sleep(delay)
            t += 1
    except KeyboardInterrupt:
        clear()
        print("Merry Christmas guys 🎄")

christmas_tree_animated(height=10, frames=120, fps=12)
