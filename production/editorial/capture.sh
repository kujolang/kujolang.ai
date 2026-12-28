#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
repo="${PUBLISHING_SOURCE:?Set PUBLISHING_SOURCE to the Publishing House Factory repository}"
mkdir -p frames
# Invoke the original Python validator in place. Nothing in the example is edited.
PYTHONDONTWRITEBYTECODE=1 python3 - "$repo" <<'PY'
from pathlib import Path
import json,sys,hashlib
root=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(root/'src'))
from editorial import validate_claims
sample=root/'docs/example-campaign'
def read(path):return json.loads(path.read_text())
manifest=read(sample/'manifest.json')
for f in manifest['files']:
    assert hashlib.sha256((sample/f['path']).read_bytes()).hexdigest()==f['sha256']
sources={s['id']:{'text':(root/'examples'/s['path']).read_text()} for s in read(root/'examples/videoops-launch.json')['sources']}
claims=read(sample/'evidence.json')['claims']
validate_claims(claims,sources)
claim=next(c for c in claims if c['id']=='fresh-ubuntu-readiness-timings')
original=claim['quote']
assert '49.765' in original
altered=original.replace('49.765','49.766')
claim['quote']=altered
try:validate_claims(claims,sources)
except ValueError as ex:reason=str(ex)
else:raise RuntimeError('Changed excerpt unexpectedly accepted')
claim['quote']=original
validate_claims(claims,sources)
proof=dict(run=manifest['runId'],status=manifest['status'],claims=len(claims),sources=len(sources),quote=original,changed=altered,rejected=reason,restored=True,review=read(sample/'package-review.json')['verdict'])
Path('proof.json').write_text(json.dumps(proof,indent=2)+'\n')
PY
for i in 0 1 2 3;do
 unzip -p "$repo/docs/media/publishing-house-demo-source.zip" "project/assets/asset-$i.mp4" >"frames/source-$i.mp4"
 ffmpeg -v error -y -ss 3.3 -i "frames/source-$i.mp4" -t 5 -vf 'fps=12,scale=1440:810' -start_number 0 -q:v 2 "frames/c$i-%d.jpg"
done
