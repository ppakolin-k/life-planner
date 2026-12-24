"""Builds the style guide from the real app, so the two can never drift apart.
Run from life-planner/:  python3 design-system/build.py
Reads  index.html (the app), design-system/guide.html (the words), design-system/seed.js (made-up data)
Writes design-system/index.html: one file, with a sample of the app inside it (no keys, no real data)"""
import re,os,json,base64
d=os.path.dirname(os.path.abspath(__file__));rd=lambda p:open(os.path.join(d,p),encoding='utf-8').read()
def wr(p,s):open(os.path.join(d,p),'w',encoding='utf-8').write(s)
b64=lambda f:base64.b64encode(open(os.path.join(d,'fonts',f),'rb').read()).decode()
face=lambda n,w,f,u:"@font-face{font-family:'%s';font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%(n,w,b64(f),u)
# The real fonts travel inside the guide, so sizes can be judged offline too
fonts=''.join(face('IBM Plex Sans Thai',w,'IBMPlexSansThai-%d.woff2'%w,'U+0E01-0E5B,U+200C-200D,U+25CC') for w in (400,500,600))+face('Inter','400 600','Inter-latin.woff2','U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212')
app=rd('../index.html');css=re.search(r'<style>(.*?)</style>',app,re.S).group(1)
star=re.search(r"const STAR='([^']*)'",app);gs=re.search(r"const GS=\[(.*?)\];",app,re.S).group(1)
shapes=[star.group(1) if x.strip()=='STAR' else x.strip().strip("'") for x in re.split(r",(?='|STAR)",gs)]
nav=re.search(r'<nav id="nav".*?</nav>',app,re.S).group(0)
icons=''.join('<div class="g-ic">%s<span>%s</span></div>'%(a,b) for a,b in re.findall(r'<a href="#\w+">(<svg.*?</svg>)([^<]+)</a>',nav))
mark=lambda i:'<svg class="gm k%d" viewBox="0 0 24 24" aria-hidden="true">%s</svg>'%(i,shapes[i])
pk=re.search(r'/\*PICKERS\*/.*?/\*/PICKERS\*/',app,re.S).group(0)
g=rd('guide.html').replace('/*APP_PICKERS*/',pk).replace('/*FONTS*/',fonts).replace('/*APP_CSS*/',css).replace('<!--ICONS-->',icons)
g=re.sub(r'\{\{mark(\d)\}\}',lambda m:mark(int(m.group(1))),g)
s,n=re.subn(r"const SB_URL='[^']*',SB_KEY='[^']*'","const SB_URL='',SB_KEY=''",app,count=1);assert n==1
s=re.sub(r'<script src="https://cdn[^"]*"></script>\n?','',s)
s,n=re.subn(r'<link href="https://fonts\.googleapis[^>]*>',lambda m:'<style>'+fonts+'</style>',s);assert n==1
hook="""
/* Opens one page and one state for the guide. Links stay inside the frame. */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!e.defaultPrevented){e.preventDefault();location.hash=a.getAttribute('href')}});
(async()=>{const w=()=>new Promise(r=>setTimeout(r,80));await w();for(const x of (window.DS_SHOW||'').split(',').filter(Boolean)){const el=document.querySelector(x);if(el)el.click();await w()}if(document.activeElement)document.activeElement.blur();scrollTo(0,0)})();
"""
k=s.rindex('\nrender();\n')+len('\nrender();\n');s=s[:k-len('render();\n')]+'if(!window.DS_EMPTY){'+rd('seed.js')+'\n}'+'\nrender();\n'+hook+s[k:]
assert 'supabase.co' not in s and 'sb_publishable' not in s
g=g.replace('/*SAMPLE*/',json.dumps(s,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\u0021--'))
wr('index.html',g)
print('built',len(shapes),'shapes')
