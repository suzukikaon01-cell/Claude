// Rebuild the production and gallery bundles from their shared sources.
// Keep render hook identifiers stable for the pose and material regression tests.
const {buildSync}=require('esbuild');
for(const k of ['renderer','monster-gallery']){
  buildSync({entryPoints:['src/'+k+'.js'],bundle:true,format:'iife',
    minifyWhitespace:true,minifyIdentifiers:k!=='renderer',minifySyntax:k!=='renderer',
    outfile:'dist/'+k+'.js',legalComments:'eof'});
}
