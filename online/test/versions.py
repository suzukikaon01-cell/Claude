# 发布前核对：python3 online/test/versions.py . origin/gh-pages（先 git fetch origin gh-pages:refs/remotes/origin/gh-pages）
# 列出内容和线上不同、但 index.html 里 ?v= 没换的脚本。漏换的话，玩家浏览器会继续用旧文件，服务器的版本核对也看不出来
import re,subprocess,sys,os
root=sys.argv[1];live=sys.argv[2]
show=lambda f:subprocess.run(['git','-C',root,'show',live+':'+f],capture_output=True).stdout
pat=re.compile(r'(?:src|href)="([^"?]+\.(?:js|css|json))\?v=([^"]+)"')
new=dict(pat.findall(open(os.path.join(root,'dist/index.html'),encoding='utf8').read()));old=dict(pat.findall(show('index.html').decode()))
bad=[]
for f,v in new.items():
    a=open(os.path.join(root,'dist',f),'rb').read();b=show(f)
    if b and a.replace(b'\r\n',b'\n')!=b.replace(b'\r\n',b'\n') and old.get(f)==v:bad.append(f+' v='+v)
print(len(new),'个脚本；内容变了版本号没变：',bad)
