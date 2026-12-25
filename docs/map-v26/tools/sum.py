import json,glob,sys,statistics as S
for arm in sys.argv[2:]:
    R=[json.loads(t) for f in glob.glob(f'{sys.argv[1]}/{arm}-*.json') if (t:=open(f).read().strip())]
    if not R: print(arm,'none');continue
    m=lambda v:round(S.mean(v),1) if v else None
    end=[r for r in R if r['win']>=0]
    print(arm,'n',len(R),'ended',len(end),'blue',sum(r['win']==0 for r in end),'len',m([r['len']/60 for r in end]),'t1 min',m([r['towers'][0][0]/60 for r in R if r['towers']]),'outer all',m([len([t for t in r['towers'] if t[3]==0]) for r in R]),'kills',m([sum(r['kills']) for r in R]),'stuck',sum(r['stuck'] for r in R),'wall',sum(r.get('inWall',0) for r in R),'errs',sum(r['errs']+r['obs'] for r in R),'sec',m([r['sec'] for r in R]))
    print('  meet',[m([r['meet'][k][0] for r in R if k in r['meet']]) for k in '012'],'lvl10',{ro:m([x[2] for r in R if '10' in r['lvl'] for x in r['lvl']['10'] if x[1]==ro]) for ro in ('top','jungle','mid','adc','support')},'tl',[m([r['tl'][k] for r in R]) for k in (0,1)],'kd',[m([r['kills'][k] for r in R]) for k in (0,1)])
    print('  stuckAt',[p for r in R for p in r.get('stuckAt',[])][:12])
