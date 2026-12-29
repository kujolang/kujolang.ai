"""Exercise the integration's Python Service exactly as in scripts/real-tools.py."""
import json, sys, tempfile, subprocess, shutil
from pathlib import Path
root=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(root/'kujo-hermes'))
from kujo_hermes.config import Config
from kujo_hermes.service import Service

with tempfile.TemporaryDirectory() as tmp:
    workspace=Path(tmp).resolve()/'repo'
    workspace.mkdir()
    def write(name,text):
        (workspace/name).write_text(text+'\n')
    write('README.md','# Invoice CLI')
    write('VERSION','2.4.0')
    write('CHANGELOG.md','# Changelog\n\n## 2.4.0\n\nAdd CSV export.')
    write('package.json','{"name":"invoice-cli","version":"2.3.0"}')
    def git(*args):
        subprocess.run(['git',*args],cwd=workspace,check=True)
    git('init','-q')
    git('add','.')
    git('-c','user.name=Fixture','-c','user.email=demo@example.org','commit','-qm','Invoice CLI')
    config=Config(ecosystem_root=str(root),kujo_bin=str(Path(shutil.which('kujo')).resolve()),trusted_workspaces=(str(workspace),),profile='full',timeout_seconds=45)
    service=Service(config,Path(tmp)/'state',lambda *a,**kw:{'approved':False})
    results=[]
    try:
        for version in ('2.3.0','2.4.0'):
            write('package.json',json.dumps({'name':'invoice-cli','version':version},separators=(',',':')))
            result=service.execute('kujo.concord.artifacts.scan',{},str(workspace))
            assert service.receipts(result['receipt_id'],12000)['verified']
            report=result["result"]["structured"]
            findings=[{key:item[key].replace(str(workspace)+"/","") for key in ("id","title","severity")} for item in report["findings"]]
            results.append(dict(package_version=version, changelog_version="2.4.0",receipt_id=result["receipt_id"],receipt_digest=result["receipt_digest"],verified=True,ability=result["ability_id"],exit_code=result["result"]["exit_code"],summary=report["summary"],findings=findings))
    finally:
        service.close()
    print(json.dumps(results,indent=2))
