import json, pathlib, subprocess, sys
p=pathlib.Path('/tmp/kujo-comparison-audit-20261222');rows=[]
for name,expr in [('echo-valid','sdk.echo_sync(42)'),('echo-invalid','sdk.echo_sync("wrong")'),('plus-valid','sdk.plus_sync(41)'),('plus-invalid','sdk.plus_sync("bad")')]:
    code='import json,baml_sdk as sdk\ntry:\n value='+expr+'\n print(json.dumps({"kind":"return","type":type(value).__name__,"repr":repr(value)}))\nexcept Exception as e:\n print(json.dumps({"kind":"error","type":type(e).__name__,"message":str(e)}))'
    r=subprocess.run([sys.executable,'-X','faulthandler','-c',code],cwd=p/'baml-boundary',env={'PATH':'/usr/bin:/bin','HOME':str(p),'TMPDIR':str(p),'DO_NOT_TRACK':'1'},capture_output=True,text=True,timeout=25)
    rows.append({'name':name,'expression':expr,'exit':r.returncode,'stdout':r.stdout,'stderr':r.stderr})
    print(name,r.returncode,r.stdout.strip(),flush=True)
(p/'baml-028-sync-results.json').write_text(json.dumps(rows,indent=2)+'\n')
