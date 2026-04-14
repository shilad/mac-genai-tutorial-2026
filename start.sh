#!/bin/bash
PORT="${1:-3000}"
echo "Starting Tone Matrix on http://localhost:$PORT"
echo "Press Ctrl+C to stop the server."
python3 -m http.server "$PORT" &
SERVER_PID=$!
sleep 1
open "http://localhost:$PORT"
trap "kill $SERVER_PID 2>/dev/null" EXIT
wait $SERVER_PID
