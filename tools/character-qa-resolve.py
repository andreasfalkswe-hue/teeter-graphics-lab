import json,os,pathlib,re,subprocess
root=pathlib.Path('.')
manifest=json.loads((root/'tools/character-qa-target.json').read_text())
wrapper=os.environ.get('QA_WRAPPER','').strip() or manifest['wrapper']
if not re.fullmatch(r'arena-\d{3}[-a-z0-9]*\.html',wrapper):
    raise SystemExit('Explicit versioned Arena wrapper required')
src=(root/wrapper).read_text()
matches=re.findall(r"\{name:'(ARENA|SHIBUYA|CASTAWAY ISLAND)',url:'\.\./([^']+\.html)'",src)
assert len(matches)==3 and len(dict(matches))==3,'Expected exactly three distinct gameplay scene mappings'
scenes=dict(matches)
assert set(scenes)=={'ARENA','SHIBUYA','CASTAWAY ISLAND'}
def spec(id,name,q,seconds):
    file=scenes[name]
    assert re.fullmatch(r'(?:environment-lab/)?[a-z0-9-]+\.html',file),'Unexpected scene path'
    assert (root/file).is_file()
    sha=subprocess.check_output(['git','hash-object',file],text=True).strip()
    return dict(id=id,kind='game',file=file,sha=sha,quality=q,seconds=seconds,wrapper=wrapper)
pre=spec('preflight','ARENA',25,4)
matrix=[spec('arena25','ARENA',25,300),spec('arena100','ARENA',100,300),spec('shibuya100','SHIBUYA',100,300),spec('island100','CASTAWAY ISLAND',100,300)]
print(json.dumps({'wrapper':wrapper,'preflight':pre,'matrix':matrix},indent=2))
with open(os.environ['GITHUB_OUTPUT'],'a') as f:
    f.write('preflight='+json.dumps(pre,separators=(',',':'))+'\n')
    f.write('matrix='+json.dumps({'include':[{'id':x['id'],'spec':json.dumps(x,separators=(',',':'))} for x in matrix]},separators=(',',':'))+'\n')
