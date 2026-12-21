# Monta index.html: embute three.min.js (r152) e pp.min.js (EffectComposer+bloom) no src/skyhop_src.html
# Uso: python3 tools/build.py <caminho/three.min.js>   (pp.min.js fica ao lado deste script)
import sys,os
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(here)
three=open(sys.argv[1] if len(sys.argv)>1 else 'three.min.js').read().replace('</script','<\\/script')
pp=open(os.path.join(here,'pp.min.js')).read().replace('</script','<\\/script')
s=open(os.path.join(root,'src','skyhop_src.html')).read()
open(os.path.join(root,'index.html'),'w').write(s.replace('<!--THREE-->','<script>'+three+'</script><script>'+pp+'</script>'))
print('ok')
