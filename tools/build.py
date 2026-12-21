s=open('src/skyhop_src.html').read()
t=open('three.min.js').read().replace('</script','<\\/script')
open('index.html','w').write(s.replace('<!--THREE-->','<script>'+t+'</script>'))
