"""Builds index.html from the source parts in src/.
Usage: python3 build.py
"""
from pathlib import Path
root = Path(__file__).parent
src = root / "src"
shell = (src / "shell.html").read_text(encoding="utf-8")
game = (src / "game.js").read_text(encoding="utf-8")
marker = "/* ===== boot ===== */"
k = game.index(marker)
order = ["core.js", "sdf.js", "gfx.js", "world.js", "kampus.js", "i18n.js", "i18n-extra.js", "i18n-extra2.js"]
parts = [(src / f).read_text(encoding="utf-8") for f in order]
parts += [game[:k]] + [(src / f).read_text(encoding="utf-8") for f in ["enemies.js", "music.js", "chapters.js", "extras.js", "modes.js", "hero.js", "zombie-v2.js", "dog.js", "humans.js", "bossv2.js"]] + [game[k:]]
(root / "index.html").write_text(shell.replace("/*CORE*/", "\n".join(parts)), encoding="utf-8")
print("index.html built")
