#!/bin/zsh
cd "$(dirname "$0")"
(sleep 1 && open http://localhost:4321) &
node editor/server.mjs
