# bash live_all.sh OUT script...: run scripts one after another on the local model, one output file each
out=$1; shift
for t in "$@"; do
  s=$(date +%s); "$PY" live.py $t.py > "$out/$t.txt" 2>&1; echo "exit $? $(( $(date +%s) - s ))s" >> "$out/$t.txt"
done
