import hashlib,json,os,pathlib,platform,subprocess
p=pathlib.Path('/tmp/kujo-comparison-audit-20261228');z=p/'zero'; project=p/'project'; results=[]
env={'PATH':'/usr/bin:/bin','HOME':str(p),'TMPDIR':str(p)}
for name,args in [('version',['--version']),('old-init',['init','--json']),('new',['new',str(project)]),('verify',['verify','--project',str(project)]),('invalid-range',['write','--project',str(project),'--range','nonexistent','--leaf-hex','c3'])]:
    r=subprocess.run(['/usr/bin/sandbox-exec','-f',str(p/'isolate.sb'),str(z),*args],cwd=p,env=env,text=True,capture_output=True,timeout=45)
    results.append({'name':name,'command':[str(z),*args],'exit':r.returncode,'stdout':r.stdout,'stderr':r.stderr})
    print(name,r.returncode,r.stdout[:120],r.stderr[:120],flush=True)
receipt={'platform':platform.platform(),'machine':platform.machine(),'binary_sha256':hashlib.sha256(z.read_bytes()).hexdigest(),'isolation':'macOS sandbox denies network and /Users reads; /private/tmp reads and writes restricted to task directory; clean environment','results':results}
(p/'results.json').write_text(json.dumps(receipt,indent=2)+'\n')
