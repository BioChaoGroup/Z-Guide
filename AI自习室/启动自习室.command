#!/bin/zsh
cd "${0:A:h}"
py="${GUIDE_PYTHON:-$HOME/miniforge3/envs/mlx/bin/python3}"
[[ -x "$py" ]] || py="$(command -v python3)"
exec "$py" -B server.py --open
