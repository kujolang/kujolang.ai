import hashlib, json, os, pathlib, platform, subprocess, sys, tempfile
root = pathlib.Path('/tmp/kujo-comparison-audit-20261222')
sb = str(root/'isolate.sb')
env = {'PATH':'/usr/local/bin:/usr/bin:/bin','HOME':str(root),'TMPDIR':str(root),'BEND_HOME':str(root/'bend/bend'),'BEND_NO_TELEMETRY':'1','KUJO_BIN':str(root/'kujo-1.8.2')}
rows=[]
def run(name, args, cwd=root):
    p=subprocess.run(['/usr/bin/sandbox-exec','-f',sb,*map(str,args)],cwd=cwd,env=env,capture_output=True,text=True,timeout=45)
    rows.append({'name':name,'command':list(map(str,args)),'cwd':str(cwd),'exit':p.returncode,'stdout':p.stdout,'stderr':p.stderr})
    print(name,p.returncode,repr(p.stdout[:150]),repr(p.stderr[:150]),flush=True)
    return p
k=root/'kujo/kujo'; old=root/'kujo-1.8.2'; bend=root/'bend/bend/bin/bend'; baml=root/'baml/bin/baml-cli'; zero=root/'zero'
for name,bin in [('kujo-current',k),('kujo-old',old)]:
    run(name+'-version',[bin,'--version'])
    run(name+'-producer',[bin,'run',root/'produce.kujo'])
run('published-exercise',[sys.executable,root/'verify.py'],root)
for name,content in [('correct','{"total":42}'),('wrong','{"total":41}'),('string','{"total":"42"}'),('bool','{"total":true}'),('float','{"total":42.0}'),('missing','{}'),('malformed','{')]:
    p=root/(name+'.json');p.write_text(content);run('checker-'+name,[sys.executable,root/'verify.py','--check',p])
for name in ['good-proof','bad-proof','open-law','copy-valid','affine-invalid']:
    run('bend-'+name,[bend,root/'bend-fixtures'/(name+'.bend'),'--check-only'])
for name in ['good','bad']:
    run('baml-'+name,[baml,'check'],root/('baml-'+name))
run('zero-old-init',[zero,'init','--json'])
run('zero-version',[zero,'--version'])
zp=pathlib.Path(tempfile.mkdtemp(prefix='zero-receipt-',dir=root))/'project'
run('zero-new',[zero,'new',zp])
run('zero-verify',[zero,'verify','--project',zp])
run('zero-unknown-range',[zero,'write','--project',zp,'--range','nonexistent','--leaf-hex','c3'])
data={'os':platform.platform(),'machine':platform.machine(),'python':platform.python_version(),'hashes':{str(p):hashlib.sha256(p.read_bytes()).hexdigest() for p in [k,old,bend,baml,zero,root/'produce.kujo',root/'verify.py']},'isolation':'macOS sandbox: network denied, /Users reads denied, /private/tmp reads and writes limited to the task directory; clean environment','results':rows}
(root/'probe-results.json').write_text(json.dumps(data,indent=2)+'\n')
